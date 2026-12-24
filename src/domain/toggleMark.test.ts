import { describe, expect, it } from "vitest";
import { toggleMark } from "./toggleMark";

describe("toggleMark", () => {
  it("adds an unmarked number", () => {
    expect(toggleMark([4], 12)).toEqual([4, 12]);
  });

  it("removes a marked number", () => {
    expect(toggleMark([4, 12], 4)).toEqual([12]);
  });
});
