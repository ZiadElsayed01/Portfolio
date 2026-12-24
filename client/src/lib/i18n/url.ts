import type { Locale } from "./dictionaries";

// English lives at "/" and Arabic under "/ar". The routes themselves have no
// language in them: the router adds and removes the prefix.

const ARABIC_PREFIX = /^\/ar(?=\/|$)/;

/** Never prefixed: the dashboard is English only, the files are for crawlers. */
const UNPREFIXED = /^\/(admin(\/|$)|sitemap\.xml$|robots\.txt$)/;

export function localeFromPath(pathname: string): Locale {
  return ARABIC_PREFIX.test(pathname) ? "ar" : "en";
}

export function stripLocale(pathname: string): string {
  return pathname.replace(ARABIC_PREFIX, "") || "/";
}

/** The public path of a page in a language. `pathname` has no prefix. */
export function localizePath(pathname: string, locale: Locale): string {
  if (locale === "en" || UNPREFIXED.test(pathname)) return pathname;
  return pathname === "/" ? "/ar" : `/ar${pathname}`;
}

/** Remembers the choice, so typing the bare domain returns to that language. */
export const LOCALE_COOKIE = "portfolio-locale";

export function saveLocale(locale: Locale): void {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
}
