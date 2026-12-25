import { drawStorageKey } from "./drawStorageKey";

export function writeDraws(quantity: number, numbers: number[]): void {
  try {
    localStorage.setItem(drawStorageKey(quantity), JSON.stringify(numbers));
  } catch {
    // The draw remains active if browser storage is unavailable.
  }
}
