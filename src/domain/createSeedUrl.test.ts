import { describe, expect, it } from "vitest";
import { createSeedUrl } from "./createSeedUrl";

describe("createSeedUrl", () => {
  it("keeps the app path and encodes the seed", () => {
    expect(createSeedUrl("ANA 2026", 90, "https://epersonf.github.io/bingo/?old=yes"))
      .toBe("https://epersonf.github.io/bingo/?seed=ANA+2026&n=90");
  });
});
