import { describe, it, expect, vi, beforeEach } from "vitest";

// Plan Day 37: the star balance rules, against an in-memory stand-in for the
// two tables involved (attempts with their star ratings, and hint_spends).

const store = vi.hoisted(() => ({ attempts: [], spends: [], locks: 0 }));

vi.mock("../db", () => {
  const client = {
    attempt: {
      findMany: async ({ where }) => store.attempts.filter((a) => a.userId === where.userId && a.stars !== null)
    },
    hintSpend: {
      aggregate: async ({ where, _sum, _max }) => {
        const rows = store.spends.filter(
          (s) => s.userId === where.userId && (!where.encounterId || s.encounterId === where.encounterId)
        );
        if (_sum) return { _sum: { stars: rows.length ? rows.reduce((t, r) => t + r.stars, 0) : null } };
        return { _max: { level: rows.length ? Math.max(...rows.map((r) => r.level)) : null } };
      },
      findUnique: async ({ where }) => {
        const k = where.userId_encounterId_level;
        return store.spends.find((s) => s.userId === k.userId && s.encounterId === k.encounterId && s.level === k.level) ?? null;
      },
      create: async ({ data }) => {
        store.spends.push(data);
        return data;
      }
    },
    $queryRaw: async () => {
      store.locks += 1;
      return [{ "?column?": 1 }];
    }
  };
  client.$transaction = async (fn) => fn(client);
  return { db: client };
});

const { starBalance, highestHintLevel, getStarBalance, spendStarsForHint } = await import("./hintStars.js");

beforeEach(() => {
  // u1 has earned 4 stars: best of py-001 is 1, py-002 is 3.
  store.attempts = [
    { userId: "u1", encounterId: "py-001", stars: 0 },
    { userId: "u1", encounterId: "py-001", stars: 1 },
    { userId: "u1", encounterId: "py-002", stars: 3 },
    { userId: "u1", encounterId: "py-003", stars: null },
    { userId: "u2", encounterId: "py-001", stars: 3 }
  ];
  store.spends = [];
  store.locks = 0;
});

describe("starBalance", () => {
  it("is earned minus spent, never below 0", () => {
    expect(starBalance(4, 1)).toBe(3);
    expect(starBalance(4, 4)).toBe(0);
    expect(starBalance(2, 5)).toBe(0);
  });
});

describe("spendStarsForHint", () => {
  it("charges 1, 2 and 4 stars for hints 1 to 3 while the balance covers them", async () => {
    expect(await spendStarsForHint("u1", "py-004", 1, 1)).toEqual({ ok: true, charged: 1, balance: 3 });
    expect(await spendStarsForHint("u1", "py-004", 2, 2)).toEqual({ ok: true, charged: 2, balance: 1 });
    expect(await getStarBalance("u1")).toEqual({ earned: 4, spent: 3, balance: 1 });
    expect(await highestHintLevel("u1", "py-004")).toBe(2);
  });

  it("blocks a hint that costs more than the balance, and records nothing", async () => {
    await spendStarsForHint("u1", "py-004", 1, 1);
    await spendStarsForHint("u1", "py-004", 2, 2);
    expect(await spendStarsForHint("u1", "py-004", 3, 4)).toEqual({ ok: false, balance: 1 });
    expect(store.spends).toHaveLength(2);
    expect(await highestHintLevel("u1", "py-004")).toBe(2);
  });

  it("blocks every paid hint at a balance of 0", async () => {
    expect(await spendStarsForHint("u9", "py-001", 1, 1)).toEqual({ ok: false, balance: 0 });
  });

  it("never charges a level twice: asking again is free", async () => {
    await spendStarsForHint("u1", "py-004", 1, 1);
    // e.g. a double click that raced past the service's "already asked" check
    expect(await spendStarsForHint("u1", "py-004", 1, 1)).toEqual({ ok: true, charged: 0, balance: 3 });
    expect(await spendStarsForHint("u1", "py-004", 1, 0)).toEqual({ ok: true, charged: 0, balance: 3 });
    expect(store.spends).toHaveLength(1);
  });

  it("takes the per-pilot lock before reading the balance", async () => {
    await spendStarsForHint("u1", "py-004", 1, 1);
    expect(store.locks).toBe(1);
  });

  it("keeps each pilot's balance separate", async () => {
    await spendStarsForHint("u1", "py-004", 1, 1);
    expect(await getStarBalance("u2")).toEqual({ earned: 3, spent: 0, balance: 3 });
    expect(await highestHintLevel("u2", "py-004")).toBe(0);
  });
});
