import { createIsomorphicFn } from "@tanstack/react-start";
import { getCookie } from "@tanstack/react-start/server";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

import { dictionaries, type Locale, type Localized, type TranslationKey } from "./dictionaries";

const STORAGE_KEY = "portfolio-locale";

const toLocale = (value: string | undefined): Locale | undefined =>
  value === "ar" || value === "en" ? value : undefined;

/** The visitor's saved language, read from a cookie so the server renders it too. */
export const readLocale = createIsomorphicFn()
  .server((): Locale => toLocale(getCookie(STORAGE_KEY)) ?? "en")
  .client((): Locale => {
    const match = document.cookie.match(new RegExp(`(?:^|; )${STORAGE_KEY}=([^;]*)`));
    return toLocale(match?.[1]) ?? "en";
  });

function saveLocale(locale: Locale) {
  window.localStorage.setItem(STORAGE_KEY, locale);
  document.cookie = `${STORAGE_KEY}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

type I18nValue = {
  locale: Locale;
  dir: "ltr" | "rtl";
  setLocale: (locale: Locale) => void;
  toggleLocale: () => void;
  t: (key: TranslationKey) => string;
  tl: (value: Localized) => string;
};

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() => readLocale());

  // Visitors who chose a language before the cookie existed only have it here.
  useEffect(() => {
    const stored = toLocale(window.localStorage.getItem(STORAGE_KEY) ?? undefined);
    if (!stored) return;
    setLocaleState(stored);
    saveLocale(stored);
  }, []);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next);
    saveLocale(next);
  }, []);

  const value = useMemo<I18nValue>(
    () => ({
      locale,
      dir: locale === "ar" ? "rtl" : "ltr",
      setLocale,
      toggleLocale: () => setLocale(locale === "en" ? "ar" : "en"),
      t: (key) => dictionaries[locale][key] ?? dictionaries.en[key],
      // A field left empty in one language shows the other, not a blank.
      tl: (value) => value[locale] || value.en || value.ar,
    }),
    [locale, setLocale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}

export type { Locale, Localized, TranslationKey };
