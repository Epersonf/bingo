import { hashSeed } from "./hashSeed";
import { normalizeSeed } from "./normalizeSeed";
import type { BingoBoard, BingoCell } from "./types";

export function generateBoard(seed: string, quantity: number): BingoBoard {
  if (!Number.isInteger(quantity) || quantity < 25) throw new RangeError("Quantity must be at least 25");
  const normalized = normalizeSeed(seed);
  const columns: number[][] = [];

  for (let column = 0; column < 5; column += 1) {
    const start = Math.floor((column * quantity) / 5) + 1;
    const end = Math.floor(((column + 1) * quantity) / 5);
    const key = quantity === 75 ? `${normalized}:${column}` : `${normalized}:${quantity}:${column}`;
    const stateSeed = hashSeed(key);
    let state = stateSeed || 1;
    const numbers: number[] = [];

    while (numbers.length < 5) {
      state ^= state << 13;
      state ^= state >>> 17;
      state ^= state << 5;
      const candidate = start + ((state >>> 0) % (end - start + 1));
      if (!numbers.includes(candidate)) numbers.push(candidate);
    }
    columns.push(numbers.sort((left, right) => left - right));
  }

  const board: BingoBoard = [
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, "FREE", 0, 0],
    [0, 0, 0, 0, 0],
    [0, 0, 0, 0, 0],
  ];
  for (let row = 0; row < 5; row += 1) {
    for (let column = 0; column < 5; column += 1) {
      if (row === 2 && column === 2) continue;
      board[row]![column] = columns[column]![row] as BingoCell;
    }
  }
  return board;
}
