import { isPatternComplete } from "./isPatternComplete";
import type { BingoBoard, WinResult } from "./types";

export function checkWinner(board: BingoBoard, calledNumbers: number[]): WinResult {
  const called = new Set(calledNumbers);
  const patterns: string[] = [];
  const letters = ["B", "I", "N", "G", "O"];
  for (let row = 0; row < 5; row += 1) {
    if (isPatternComplete(board[row] ?? [], called)) patterns.push(`Linha ${row + 1}`);
  }
  for (let column = 0; column < 5; column += 1) {
    const cells = board.map((row) => row[column] ?? -1);
    if (isPatternComplete(cells, called)) patterns.push(`Coluna ${letters[column]}`);
  }
  const main = board.map((row, index) => row[index] ?? -1);
  const reverse = board.map((row, index) => row[4 - index] ?? -1);
  if (isPatternComplete(main, called)) patterns.push("Diagonal principal");
  if (isPatternComplete(reverse, called)) patterns.push("Diagonal secundária");

  const numbers = board.flat().filter((cell): cell is number => typeof cell === "number");
  const hits = numbers.filter((number) => called.has(number));
  const missing = numbers.filter((number) => !called.has(number)).sort((left, right) => left - right);
  if (missing.length === 0) patterns.push("Cartela cheia");
  return { patterns, hits, missing };
}
