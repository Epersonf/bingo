import { drawStorageKey } from "./drawStorageKey";
import { normalizeDraws } from "./normalizeDraws";

export function readDraws(quantity: number): number[] {
  try {
    const stored = localStorage.getItem(drawStorageKey(quantity));
    if (!stored) return [];
    const value: unknown = JSON.parse(stored);
    return normalizeDraws(value, quantity);
  } catch {
    return [];
  }
}
