import { markStorageKey } from "./markStorageKey";

export function writeMarks(seed: string, quantity: number, marks: number[]): void {
  try {
    localStorage.setItem(markStorageKey(seed, quantity), JSON.stringify(marks));
  } catch {
    // The card remains usable when browser storage is unavailable.
  }
}
