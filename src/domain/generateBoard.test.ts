import { describe, expect, it } from "vitest";
import { generateBoard } from "./generateBoard";

describe("generateBoard", () => {
  it("creates the same card for normalized seeds", () => {
    expect(generateBoard(" Ana   2026 ")).toEqual(generateBoard("ana 2026"));
  });

  it("keeps each column in its number range with a free center", () => {
    const board = generateBoard("Eperson 2026");
    expect(board[2]?.[2]).toBe("FREE");
    const ranges: Array<[number, number]> = [[1, 15], [16, 30], [31, 45], [46, 60], [61, 75]];

    ranges.forEach(([minimum, maximum], column) => {
      const values = board
        .map((row) => row[column])
        .filter((value): value is number => typeof value === "number");
      expect(new Set(values).size).toBe(column === 2 ? 4 : 5);
      expect(values.every((value) => value >= minimum && value <= maximum)).toBe(true);
    });
  });
});
