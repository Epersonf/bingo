import { markStorageKey } from "./markStorageKey";

export function readMarks(seed: string, quantity: number): number[] {
  try {
    const key = markStorageKey(seed, quantity);
    const current = localStorage.getItem(key);
    const stored: unknown = current ?? (quantity === 75 ? localStorage.getItem(`eperson-bingo:${seed}`) : null);
    if (typeof stored !== "string") return [];
    const parsed: unknown = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];
    const marks = parsed.filter((mark): mark is number => Number.isInteger(mark));
    if (current === null && quantity === 75) {
      try { localStorage.setItem(key, JSON.stringify(marks)); } catch { /* Keep legacy marks readable. */ }
    }
    return marks;
  } catch {
    return [];
  }
}
