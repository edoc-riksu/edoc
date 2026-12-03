import { describe, it, expect } from "vitest";
import { readClearInfo, celebrationFor, loadClearInfo, SUIT_MODULE } from "./clearInfo";

const progress = (over = {}) => ({ progress: { slug: "python-basics", planetId: "python", title: "Python Basics", solvedCount: 9, totalCount: 10, complete: false, ...over } });
const modules = { modules: [
  { slug: "loops", planetId: "python", title: "Loops", order: 1 },
  { slug: "python-basics", planetId: "python", title: "Python Basics", order: 0 },
  { slug: "conditions", planetId: "python", title: "Conditions", order: 2 }
] };

describe("readClearInfo", () => {
  it("reads the module and the one after it in play order", () => {
    expect(readClearInfo(progress(), modules)).toEqual({ slug: "python-basics", title: "Python Basics", planetId: "python", complete: false, solved: 9, total: 10, next: { slug: "loops", title: "Loops" } });
  });
  it("has no next module after the last one, or when the list is missing", () => {
    expect(readClearInfo(progress({ slug: "conditions", title: "Conditions" }), modules).next).toBeNull();
    expect(readClearInfo(progress(), null).next).toBeNull();
  });
  it("is null for a missing or malformed answer", () => {
    expect(readClearInfo(null, modules)).toBeNull();
    expect(readClearInfo({ error: "Not signed in." }, modules)).toBeNull();
    expect(readClearInfo({ progress: { slug: "x" } }, modules)).toBeNull();
  });
});

describe("celebrationFor", () => {
  const info = (over) => readClearInfo(progress(over), modules);
  it("celebrates a module that was not complete and now is", () => {
    const c = celebrationFor({ before: info(), after: info({ solvedCount: 10, complete: true }) });
    expect(c.info.complete).toBe(true);
    expect(c.suit.name).toBe("Starfarer set");
  });
  it("gives the suit only for the module the hangar gates it on", () => {
    expect(SUIT_MODULE).toBe("python-basics");
    const loops = (c) => readClearInfo(progress({ slug: "loops", title: "Loops", complete: c }), modules);
    expect(celebrationFor({ before: loops(false), after: loops(true) }).suit).toBeNull();
  });
  it("does not celebrate a replay in a module that was already complete", () => {
    const done = info({ solvedCount: 10, complete: true });
    expect(celebrationFor({ before: done, after: done })).toBeNull();
  });
  it("does not celebrate when the module is still not complete", () => {
    expect(celebrationFor({ before: info(), after: info({ solvedCount: 10 - 0, complete: false }) })).toBeNull();
  });
  it("does not celebrate when either check failed", () => {
    expect(celebrationFor({ before: null, after: info({ complete: true }) })).toBeNull();
    expect(celebrationFor({ before: info(), after: null })).toBeNull();
    expect(celebrationFor()).toBeNull();
  });
});

describe("loadClearInfo", () => {
  const okJson = (body) => async () => ({ ok: true, json: async () => body });
  it("asks for the module's progress and the module list", async () => {
    const urls = [];
    const f = async (url) => { urls.push(url); return { ok: true, json: async () => (url.includes("progress") ? progress() : modules) }; };
    const got = await loadClearInfo("python-basics", f);
    expect(urls.sort()).toEqual(["/api/modules", "/api/modules/python-basics/progress"]);
    expect(got.next.slug).toBe("loops");
  });
  it("is null when signed out, offline, or no module is given", async () => {
    expect(await loadClearInfo("python-basics", async (url) => (url.includes("progress") ? { ok: false, status: 401 } : { ok: true, json: async () => modules }))).toBeNull();
    expect(await loadClearInfo("python-basics", async () => { throw new Error("offline"); })).toBeNull();
    expect(await loadClearInfo(undefined, okJson(progress()))).toBeNull();
  });
});
