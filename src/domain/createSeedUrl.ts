export function createSeedUrl(seed: string, currentUrl: string): string {
  const url = new URL(currentUrl);
  url.search = "";
  url.searchParams.set("seed", seed);
  return url.toString();
}
