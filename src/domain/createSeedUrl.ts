export function createSeedUrl(seed: string, quantity: number, currentUrl: string): string {
  const url = new URL(currentUrl);
  url.search = "";
  url.searchParams.set("seed", seed);
  url.searchParams.set("n", String(quantity));
  return url.toString();
}
