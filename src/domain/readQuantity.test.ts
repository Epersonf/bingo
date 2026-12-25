import { describe, expect, it } from "vitest";
import { readQuantity } from "./readQuantity";

describe("readQuantity", () => {
  it("accepts a valid URL quantity", () => {
    expect(readQuantity("90")).toBe(90);
  });

  it("uses 75 when the URL quantity is missing or too small", () => {
    expect(readQuantity(null)).toBe(75);
    expect(readQuantity("24")).toBe(75);
  });
});
