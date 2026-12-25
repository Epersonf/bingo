export function normalizeDraws(value: unknown, quantity: number): number[] {
  const entries: unknown[] = Array.isArray(value) ? value : [];
  const valid = entries.filter((number): number is number =>
    typeof number === "number" && Number.isInteger(number) && number >= 1 && number <= quantity,
  );
  return [...new Set(valid)];
}
