import { Link } from "@tanstack/react-router";
import { Download, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

import { LanguageToggle, ThemeToggle } from "./toggles";
import { useI18n } from "@/lib/i18n";
import { useSite } from "@/lib/site";
import type { TranslationKey } from "@/lib/i18n/dictionaries";

const links: { to: string; key: TranslationKey }[] = [
  { to: "/", key: "nav.home" },
  { to: "/about", key: "nav.about" },
  { to: "/experience", key: "nav.experience" },
  { to: "/projects", key: "nav.projects" },
  { to: "/skills", key: "nav.skills" },
  { to: "/contact", key: "nav.contact" },
];

export function Navbar() {
  const { t, tl } = useI18n();
  const site = useSite();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [open]);

  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <nav
        aria-label={t("a11y.mainNav")}
        className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 md:px-6"
      >
        <Link
          to="/"
          className="group flex items-center gap-2"
          aria-label={tl(site.name)}
          onClick={() => setOpen(false)}
        >
          <span className="grid size-10 place-items-center rounded-md bg-primary font-display text-lg font-extrabold text-primary-foreground">
            Z
          </span>
          <span className="hidden font-display text-md font-bold tracking-tight sm:block">
            {tl(site.name)}
          </span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                activeOptions={{ exact: link.to === "/" }}
                activeProps={{ className: "text-primary bg-accent" }}
                inactiveProps={{ className: "text-muted-foreground" }}
                className="rounded-full px-4 py-2 text-sm font-medium transition-colors hover:text-foreground"
              >
                {t(link.key)}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <a
            href="/Ziad-El-Sayed-Ibrahem-CV.pdf"
            download="Ziad-El-Sayed-Ibrahem-CV.pdf"
            aria-label={t("common.downloadCv")}
            className="hidden h-9 items-center gap-1.5 rounded-full border border-primary/40 bg-primary/10 px-3.5 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground sm:inline-flex"
          >
            <Download className="size-3.5" aria-hidden />
            {t("common.cvShort")}
          </a>
          <LanguageToggle />
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-label={t("nav.menu")}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid size-9 place-items-center rounded-full border border-border lg:hidden"
          >
            {open ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </nav>

      {open ? (
        <ul id="mobile-menu" className="border-t border-border bg-background px-5 pb-4 lg:hidden">
          {links.map((link) => (
            <li key={link.to}>
              <Link
                to={link.to}
                activeOptions={{ exact: link.to === "/" }}
                activeProps={{ className: "text-primary" }}
                onClick={() => setOpen(false)}
                className="block border-b border-border/60 py-3 text-sm font-medium last:border-b-0"
              >
                {t(link.key)}
              </Link>
            </li>
          ))}
          <li className="pt-3">
            <a
              href="/Ziad-El-Sayed-Ibrahem-CV.pdf"
              download="Ziad-El-Sayed-Ibrahem-CV.pdf"
              onClick={() => setOpen(false)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90"
            >
              <Download className="size-4" aria-hidden />
              {t("common.downloadCv")}
            </a>
          </li>
        </ul>
      ) : null}
    </header>
  );
}
