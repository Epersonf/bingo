export type BingoCell = number | "FREE";
export type BingoBoard = BingoCell[][];
export type WinResult = { patterns: string[]; hits: number[]; missing: number[] };
