import type { BingoCell } from "./types";

export function isPatternComplete(cells: BingoCell[], called: Set<number>): boolean {
  return cells.every((cell) => cell === "FREE" || called.has(cell));
}
