import { describe, expect, it } from "vitest";
import { checkWinner } from "./checkWinner";
import { generateBoard } from "./generateBoard";

describe("checkWinner", () => {
  const board = generateBoard("Ana 2026", 75);

  it("detects completed rows and returns missing numbers", () => {
    const row = board[0]?.filter((cell): cell is number => typeof cell === "number") ?? [];
    const result = checkWinner(board, row);
    expect(result.patterns).toContain("Linha 1");
    expect(result.hits).toHaveLength(5);
    expect(result.missing).toHaveLength(19);
  });

  it("detects columns and diagonals with the free center", () => {
    const column = board.map((row) => row[0]).filter((cell): cell is number => typeof cell === "number");
    const diagonal = [board[0]?.[0], board[1]?.[1], board[3]?.[3], board[4]?.[4]]
      .filter((cell): cell is number => typeof cell === "number");
    expect(checkWinner(board, column).patterns).toContain("Coluna B");
    expect(checkWinner(board, diagonal).patterns).toContain("Diagonal principal");
  });

  it("detects a full card", () => {
    const numbers = board.flat().filter((cell): cell is number => typeof cell === "number");
    expect(checkWinner(board, numbers).patterns).toContain("Cartela cheia");
  });
});
