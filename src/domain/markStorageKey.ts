export function markStorageKey(seed: string, quantity: number): string {
  return `eperson-bingo:${seed}:${quantity}`;
}
