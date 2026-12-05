import { describe, it, expect } from "vitest";
import { continuePill, planetProgress } from "./continuePill";

const mod = (slug, title, solved, total, planetId = "python") => ({ slug, planetId, title, solved, total, complete: total > 0 && solved === total });

describe("continuePill", () => {
  it("says Start, at encounter 1, for a pilot with no progress", () => {
    const pill = continuePill([mod("python-basics", "Python Basics", 0, 10), mod("loops", "Loops", 0, 10)]);
    expect(pill).toEqual({ key: "Start", value: "Python Basics", meta: "Encounter 1 of 10" });
  });
  it("continues part way through a module", () => {
    expect(continuePill([mod("python-basics", "Python Basics", 4, 10)])).toEqual({ key: "Continue", value: "Python Basics", meta: "Encounter 5 of 10" });
  });
  it("moves on to the next module once one is cleared", () => {
    const pill = continuePill([mod("python-basics", "Python Basics", 10, 10), mod("loops", "Loops", 2, 10)]);
    expect(pill).toEqual({ key: "Continue", value: "Loops", meta: "Encounter 3 of 10" });
  });
  it("says Continue, not Start, for the next module even when it has no solves yet", () => {
    const pill = continuePill([mod("python-basics", "Python Basics", 10, 10), mod("loops", "Loops", 0, 10)]);
    expect(pill).toEqual({ key: "Continue", value: "Loops", meta: "Encounter 1 of 10" });
  });
  it("offers a replay when every module is cleared", () => {
    const pill = continuePill([mod("python-basics", "Python Basics", 10, 10), mod("loops", "Loops", 10, 10)]);
    expect(pill).toEqual({ key: "Replay", value: "Python Basics", meta: "All modules cleared" });
  });
  it("only looks at the planet the pill flies to, and skips empty modules", () => {
    const pill = continuePill([mod("js-basics", "JS Basics", 3, 10, "javascript"), mod("empty", "Empty", 0, 0), mod("python-basics", "Python Basics", 0, 8)]);
    expect(pill).toEqual({ key: "Start", value: "Python Basics", meta: "Encounter 1 of 8" });
  });
  it("is null when there is no data", () => {
    expect(continuePill(undefined)).toBeNull();
    expect(continuePill([])).toBeNull();
    expect(continuePill([mod("js", "JS", 1, 5, "javascript")])).toBeNull();
  });
});

describe("planetProgress", () => {
  it("is 0% for a pilot with no progress, with the real module count", () => {
    expect(planetProgress([mod("python-basics", "Python Basics", 0, 10), mod("loops", "Loops", 0, 10)])).toEqual({ python: { percent: 0, modules: 2, solved: 0, total: 20 } });
  });
  it("is the share of the planet's encounters solved, across its modules", () => {
    expect(planetProgress([mod("a", "A", 10, 10), mod("b", "B", 5, 10), mod("c", "C", 0, 10), mod("d", "D", 0, 10)]).python.percent).toBe(38);
  });
  it("keeps planets apart and skips empty modules", () => {
    const p = planetProgress([mod("a", "A", 5, 10), mod("js", "JS", 1, 4, "javascript"), mod("e", "E", 0, 0)]);
    expect(p.python).toMatchObject({ percent: 50, modules: 1 });
    expect(p.javascript).toMatchObject({ percent: 25, modules: 1 });
  });
  it("is empty with no data", () => {
    expect(planetProgress(undefined)).toEqual({});
  });
});
