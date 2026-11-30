import type { Media, PageResult } from "../tmdb-types.ts";

const blocked = new Set([
  "66046",
  "65143",
  "120057",
  "137215",
  "127008",
  "135272",
  "152511",
  "154887",
  "1123136",
  "209609",
  "153496",
  "214997",
  "203552",
  "735902",
  "561996",
  "198004",
  "206239",
  "210107",
  "234282",
  "203164",
  "219651",
  "599333",
  "919207",
  "606906",
  "231268",
  "119773",
  "223890",
  "229955",
]);

export function isBlocked(id: string | number): boolean {
  return blocked.has(String(id));
}

export function withoutBlocked<T extends PageResult<Media>>(page: T): T {
  return { ...page, results: page.results.filter((media) => !isBlocked(media.id)) };
}
