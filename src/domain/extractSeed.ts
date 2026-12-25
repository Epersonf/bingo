import { normalizeSeed } from "./normalizeSeed";

export function extractSeed(value: string): string {
  try {
    const seed = new URL(value).searchParams.get("seed");
    return normalizeSeed(seed ?? value);
  } catch {
    return normalizeSeed(value);
  }
}
