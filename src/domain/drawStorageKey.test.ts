import { describe, expect, it } from "vitest";
import { drawStorageKey } from "./drawStorageKey";

describe("drawStorageKey", () => {
  it("stores each quantity independently", () => {
    expect(drawStorageKey(75)).not.toBe(drawStorageKey(90));
  });
});
