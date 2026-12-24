export function readMarks(seed: string): number[] {
  try {
    const stored: unknown = localStorage.getItem(`eperson-bingo:${seed}`);
    if (typeof stored !== "string") return [];
    const parsed: unknown = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((mark): mark is number => Number.isInteger(mark));
  } catch {
    return [];
  }
}
