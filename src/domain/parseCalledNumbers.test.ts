import { describe, expect, it } from "vitest";
import { parseCalledNumbers } from "./parseCalledNumbers";

describe("parseCalledNumbers", () => {
  it("parses pasted lists, removes duplicates, and filters the range", () => {
    expect(parseCalledNumbers("1, 2; 2\n90 91 1.5", 90)).toEqual([1, 2, 90]);
  });
});
