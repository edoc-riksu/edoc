import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";

// Plan Day 37: the hints route. The session, the star ledger and the
// execution service are faked; the route's own rules are real.

const state = vi.hoisted(() => ({ userId: "u1", highest: 0, spend: null, serviceCalls: [] }));

vi.mock("next/headers", () => ({
  cookies: async () => ({ get: () => (state.userId ? { value: "token" } : undefined) })
}));

vi.mock("../../../../lib/server/sessionToken", () => ({
  readSessionToken: () => state.userId,
  SESSION_COOKIE_NAME: "edoc_session"
}));

vi.mock("../../../../lib/server/rateLimit", () => ({
  checkLimits: async () => ({ allowed: true, retryAfterMs: 0, scope: null })
}));

vi.mock("../../../../lib/server/hintStars", () => ({
  highestHintLevel: async () => state.highest,
  spendStarsForHint: (...args) => state.spend(...args)
}));

const { POST } = await import("./route.js");

const STAR_COST = { 1: 1, 2: 2, 3: 4 };

// Stands in for Backend 1's POST /api/v1/encounters/{id}/hints.
function fakeService({ status = 200, body } = {}) {
  return vi.fn(async (url, init) => {
    const req = JSON.parse(init.body);
    state.serviceCalls.push({ url, ...req });
    if (status !== 200) return new Response(JSON.stringify(body), { status });
    const already = req.level <= req.highest_level_asked;
    return new Response(
      JSON.stringify(
        body ?? {
          encounter_id: "py-004",
          level: req.level,
          levels_total: 3,
          text: `hint ${req.level}`,
          cost: { stars: already ? 0 : STAR_COST[req.level] }
        }
      ),
      { status: 200 }
    );
  });
}

function post(body) {
  return POST(
    new Request("http://x/api/approach/hints", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body)
    })
  );
}

beforeEach(() => {
  state.userId = "u1";
  state.highest = 0;
  state.serviceCalls = [];
  state.spend = vi.fn(async (_u, _e, _l, cost) => ({ ok: true, charged: cost, balance: 10 - cost }));
  vi.stubGlobal("fetch", fakeService());
  vi.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("POST /api/approach/hints", () => {
  it("needs a signed-in pilot", async () => {
    state.userId = null;
    const res = await post({ encounter_id: "py-004", level: 1 });
    expect(res.status).toBe(401);
    expect(state.serviceCalls).toHaveLength(0);
  });

  it.each([
    [{ encounter_id: "py-004", level: 0 }],
    [{ encounter_id: "py-004", level: 4 }],
    [{ encounter_id: "py-004", level: "1" }],
    [{ encounter_id: "../admin", level: 1 }],
    [{ level: 1 }]
  ])("rejects bad input %j", async (body) => {
    expect((await post(body)).status).toBe(400);
  });

  it("charges the service's cost and returns the hint with the balance left", async () => {
    const res = await post({ encounter_id: "py-004", level: 1 });
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ level: 1, text: "hint 1", cost: { stars: 1 }, balance: { stars: 9 } });
    expect(state.spend).toHaveBeenCalledWith("u1", "py-004", 1, 1);
    expect(state.serviceCalls[0]).toMatchObject({ level: 1, highest_level_asked: 0 });
    expect(state.serviceCalls[0].url).toMatch(/\/api\/v1\/encounters\/py-004\/hints$/);
  });

  it("tells the service which levels the pilot already has, so asking again is free", async () => {
    state.highest = 2;
    const res = await post({ encounter_id: "py-004", level: 1 });
    expect(await res.json()).toMatchObject({ text: "hint 1", cost: { stars: 0 } });
    expect(state.serviceCalls[0].highest_level_asked).toBe(2);
    expect(state.spend).toHaveBeenCalledWith("u1", "py-004", 1, 0);
  });

  it("blocks the hint when the balance is below the cost, without the hint text", async () => {
    state.highest = 2;
    state.spend = vi.fn(async () => ({ ok: false, balance: 3 }));
    const res = await post({ encounter_id: "py-004", level: 3 });
    expect(res.status).toBe(402);
    const body = await res.json();
    expect(body).toMatchObject({ code: "NOT_ENOUGH_STARS", cost: { stars: 4 }, balance: { stars: 3 } });
    expect(JSON.stringify(body)).not.toContain("hint 3");
  });

  it("reports what was actually charged when a double click already paid", async () => {
    state.spend = vi.fn(async () => ({ ok: true, charged: 0, balance: 9 }));
    const res = await post({ encounter_id: "py-004", level: 1 });
    expect(await res.json()).toMatchObject({ cost: { stars: 0 }, balance: { stars: 9 } });
  });

  it("passes the service's 409 (ask the earlier level first) through and charges nothing", async () => {
    vi.stubGlobal("fetch", fakeService({ status: 409, body: { detail: "Ask hint level 1 first" } }));
    const res = await post({ encounter_id: "py-004", level: 2 });
    expect(res.status).toBe(409);
    expect(state.spend).not.toHaveBeenCalled();
  });

  it("answers 502 and charges nothing when the service is down or sends no cost", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => { throw new Error("ECONNREFUSED"); }));
    expect((await post({ encounter_id: "py-004", level: 1 })).status).toBe(502);

    vi.stubGlobal("fetch", fakeService({ body: { level: 1, text: "hint 1", cost: { fuel: 0 } } }));
    expect((await post({ encounter_id: "py-004", level: 1 })).status).toBe(502);
    expect(state.spend).not.toHaveBeenCalled();
  });
});
