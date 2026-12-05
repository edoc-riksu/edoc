import { describe, it, expect } from "vitest";
import { slugTitle } from "./slugTitle";

describe("slugTitle", () => {
  it("title-cases a hyphenated slug", () => {
    expect(slugTitle("python-basics")).toBe("Python Basics");
    expect(slugTitle("loops")).toBe("Loops");
  });
  it("copes with empty and odd input", () => {
    expect(slugTitle("")).toBe("");
    expect(slugTitle(undefined)).toBe("");
    expect(slugTitle("--a--b-")).toBe("A B");
  });
});
