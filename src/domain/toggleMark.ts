export function toggleMark(marks: number[], number: number): number[] {
  return marks.includes(number)
    ? marks.filter((mark) => mark !== number)
    : [...marks, number];
}
