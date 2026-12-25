import { describe, expect, it } from "vitest";
import { extractSeed } from "./extractSeed";

describe("extractSeed", () => {
  it("accepts a plain seed", () => {
    expect(extractSeed("Ana 2026")).toBe("ANA 2026");
  });

  it("reads a seed from a QR link", () => {
    expect(extractSeed("https://epersonf.github.io/bingo/?seed=ana%202026")).toBe("ANA 2026");
  });
});
