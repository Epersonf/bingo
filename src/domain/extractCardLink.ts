import { extractSeed } from "./extractSeed";
import { readQuantity } from "./readQuantity";

export function extractCardLink(value: string, fallbackQuantity: number): { seed: string; quantity: number } {
  try {
    const quantity = new URL(value).searchParams.get("n");
    return { seed: extractSeed(value), quantity: quantity === null ? fallbackQuantity : readQuantity(quantity) };
  } catch {
    return { seed: extractSeed(value), quantity: fallbackQuantity };
  }
}
