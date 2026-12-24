export function writeMarks(seed: string, marks: number[]): void {
  try {
    localStorage.setItem(`eperson-bingo:${seed}`, JSON.stringify(marks));
  } catch {
    // The card remains usable when browser storage is unavailable.
  }
}
