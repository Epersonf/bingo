import { describe, expect, it } from "vitest";
import { normalizeDraws } from "./normalizeDraws";

describe("normalizeDraws", () => {
  it("keeps unique valid numbers in draw order", () => {
    expect(normalizeDraws([5, 2, 5, 91, "7", 1], 90)).toEqual([5, 2, 1]);
  });
});
