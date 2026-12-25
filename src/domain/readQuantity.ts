import { MAX_NUMBER_COUNT, MIN_NUMBER_COUNT } from "./quantityBounds";

export function readQuantity(value: string | null): number {
  const quantity = Number(value);
  return Number.isInteger(quantity) && quantity >= MIN_NUMBER_COUNT && quantity <= MAX_NUMBER_COUNT
    ? quantity
    : 75;
}
