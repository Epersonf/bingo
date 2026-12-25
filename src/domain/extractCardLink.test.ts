import { describe, expect, it } from "vitest";
import { extractCardLink } from "./extractCardLink";

describe("extractCardLink", () => {
  it("reads seed and quantity from a player link", () => {
    expect(extractCardLink("https://epersonf.github.io/bingo/?seed=Ana+2026&n=90", 75))
      .toEqual({ seed: "ANA 2026", quantity: 90 });
  });

  it("keeps the current quantity for a raw seed", () => {
    expect(extractCardLink("Ana 2026", 31)).toEqual({ seed: "ANA 2026", quantity: 31 });
  });
});
