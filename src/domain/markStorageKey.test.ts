import { describe, expect, it } from "vitest";
import { markStorageKey } from "./markStorageKey";

describe("markStorageKey", () => {
  it("separates marks by seed and quantity", () => {
    expect(markStorageKey("ANA 2026", 75)).not.toBe(markStorageKey("ANA 2026", 90));
    expect(markStorageKey("ANA 2026", 75)).not.toBe(markStorageKey("BIA 2026", 75));
  });
});
