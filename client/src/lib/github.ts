export const GITHUB_USER = "ZiadElsayed01";
export const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USER}`;

export type ContributionDay = {
  /** `YYYY-MM-DD` */
  date: string;
  count: number;
  /** GitHub's own shade, from 0 (nothing) to 4. */
  level: number;
};

export type Contributions = { total: number; days: ContributionDay[] };

/**
 * Reads the calendar off GitHub's public profile fragment, which needs no token.
 * Each day is a table cell, and its count is in the tooltip that points at it.
 */
export function parseContributions(html: string): Contributions {
  const counts = new Map<string, number>();
  for (const [, id, text] of html.matchAll(/<tool-tip[^>]*\sfor="([^"]+)"[^>]*>([^<]*)</g)) {
    const count = /^\s*([\d,]+) contribution/.exec(text ?? "")?.[1];
    if (id && count) counts.set(id, Number(count.replaceAll(",", "")));
  }

  const days: ContributionDay[] = [];
  for (const [cell] of html.matchAll(/<td[^>]*\sdata-date="[^>]*>/g)) {
    const read = (name: string) => new RegExp(`\\s${name}="([^"]*)"`).exec(cell)?.[1];
    const date = read("data-date");
    if (!date) continue;
    days.push({
      date,
      count: counts.get(read("id") ?? "") ?? 0,
      level: Number(read("data-level") ?? 0),
    });
  }
  // GitHub lists them by weekday: every Sunday, then every Monday.
  days.sort((a, b) => a.date.localeCompare(b.date));

  return { total: days.reduce((sum, day) => sum + day.count, 0), days };
}
