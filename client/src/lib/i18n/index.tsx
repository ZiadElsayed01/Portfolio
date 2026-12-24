import { createContext, useContext, useEffect, useMemo } from "react";
import type { ReactNode } from "react";

import { dictionaries, type Locale, type Localized, type TranslationKey } from "./dictionaries";

type I18nValue = {
  locale: Locale;
  dir: "ltr" | "rtl";
  t: (key: TranslationKey) => string;
  tl: (value: Localized) => string;
};

const I18nContext = createContext<I18nValue | null>(null);

/** The language comes from the URL, and switching it loads the other page. */
export function I18nProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "ar" ? "rtl" : "ltr";
  }, [locale]);

  const value = useMemo<I18nValue>(
    () => ({
      locale,
      dir: locale === "ar" ? "rtl" : "ltr",
      t: (key) => dictionaries[locale][key] ?? dictionaries.en[key],
      // A field left empty in one language shows the other, not a blank.
      tl: (value) => value[locale] || value.en || value.ar,
    }),
    [locale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used inside I18nProvider");
  return ctx;
}

export type { Locale, Localized, TranslationKey };
