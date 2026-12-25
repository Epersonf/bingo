import { describe, expect, it } from "vitest";
import { generateBoard } from "./generateBoard";

describe("generateBoard", () => {
  it("creates the same card for normalized seeds", () => {
    expect(generateBoard(" Ana   2026 ", 75)).toEqual(generateBoard("ana 2026", 75));
  });

  it("keeps each column in its number range with a free center", () => {
    const board = generateBoard("Eperson 2026", 75);
    expect(board[2]?.[2]).toBe("FREE");

    Array.from({ length: 5 }, (_, column) => column).forEach((column) => {
      const minimum = Math.floor((column * 75) / 5) + 1;
      const maximum = Math.floor(((column + 1) * 75) / 5);
      const values = board
        .map((row) => row[column])
        .filter((value): value is number => typeof value === "number");
      expect(new Set(values).size).toBe(column === 2 ? 4 : 5);
      expect(values.every((value) => value >= minimum && value <= maximum)).toBe(true);
    });
  });

  it("uses quantity in generation while staying deterministic", () => {
    const board = generateBoard("Eperson 2026", 90);
    const values = board.flat().filter((cell): cell is number => typeof cell === "number");
    expect(board).toEqual(generateBoard("Eperson 2026", 90));
    expect(board).not.toEqual(generateBoard("Eperson 2026", 75));
    expect(values).toHaveLength(24);
    expect(values.every((value) => value >= 1 && value <= 90)).toBe(true);
  });

  it("splits custom ranges across all five columns", () => {
    const board = generateBoard("Eperson 2026", 31);
    expect(board.flat().filter((cell) => typeof cell === "number")).toHaveLength(24);
    expect(board.flat().filter((cell) => typeof cell === "number").every((cell) => cell <= 31)).toBe(true);
  });
});
