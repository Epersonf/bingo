export function parseCalledNumbers(value: string, quantity: number): number[] {
  const numbers = value.split(/[\s,;]+/).map(Number);
  return [...new Set(numbers)]
    .filter((number) => Number.isInteger(number) && number >= 1 && number <= quantity)
    .sort((left, right) => left - right);
}
