import { useLocation } from "@tanstack/react-router";
import { Moon, Sun } from "lucide-react";

import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";
import { localizePath, saveLocale } from "@/lib/i18n/url";
import { useTheme } from "@/lib/theme";

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const { t } = useI18n();

  // Colours and icons follow the .dark class, which is right from the first paint.
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      aria-label={t(theme === "dark" ? "a11y.themeToLight" : "a11y.themeToDark")}
      className="rounded-full border border-border bg-[#eeff00] text-[#2d4a2d] transition-colors hover:bg-[#b4c108] dark:bg-[#a7d7fc] dark:text-[#1e3a5f] dark:hover:bg-[#8bc4f0]"
    >
      <Moon className="size-4 dark:hidden" />
      <Sun className="hidden size-4 dark:block" />
    </Button>
  );
}

export function LanguageToggle() {
  const { locale } = useI18n();
  const { pathname, searchStr } = useLocation();
  const other = locale === "en" ? "ar" : "en";

  return (
    <Button
      asChild
      variant="ghost"
      size="sm"
      className={`rounded-full border border-border px-3 font-semibold tracking-wide transition-colors ${
        locale === "ar"
          ? "bg-[#ffb3ba] text-[#5f2d2d] hover:bg-[#ff9aa2]"
          : "bg-[#c1e1c1] text-[#2d4a2d] hover:bg-[#a8d4a8]"
      }`}
    >
      {/* A plain link: the other language is another page, loaded in full. */}
      <a
        href={`${localizePath(pathname, other)}${searchStr}`}
        hrefLang={other}
        onClick={() => saveLocale(other)}
        // Named in the language it switches to, and starts with the visible text.
        aria-label={locale === "en" ? "AR — التبديل إلى العربية" : "EN — Switch to English"}
      >
        {other.toUpperCase()}
      </a>
    </Button>
  );
}
