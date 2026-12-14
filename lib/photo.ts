import { USE_PLACEHOLDERS } from "@/data/site";

/**
 * Returns a deterministic Picsum placeholder URL when USE_PLACEHOLDERS is true,
 * or the local /public path when real studio photos are ready.
 */
export function photo(
  localPath: string,
  seed: string,
  width: number,
  height: number
): string {
  if (USE_PLACEHOLDERS) {
    return `https://picsum.photos/seed/${seed}/${width}/${height}`;
  }
  return localPath;
}
