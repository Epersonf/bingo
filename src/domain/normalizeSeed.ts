export function normalizeSeed(seed: string): string {
  return seed.trim().replace(/\s+/g, " ").toUpperCase();
}
