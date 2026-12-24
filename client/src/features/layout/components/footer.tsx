import { Github, Linkedin, Mail } from "lucide-react";

import { useI18n } from "@/lib/i18n";
import { useSite } from "@/lib/site";

export function Footer() {
  const { t, tl } = useI18n();
  const site = useSite();

  return (
    <footer className="border-t border-border bg-surface/80 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 md:flex-row md:items-center md:justify-between md:px-6">
        <div>
          <p className="font-display text-sm font-bold">{tl(site.name)}</p>
          <p className="mt-1 text-sm text-muted-foreground">{t("footer.built")}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={`mailto:${site.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-2 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
          >
            <Mail className="size-4" />
            {t("contact.email")}
          </a>
          {site.github ? (
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#24292f] px-3 py-2 text-sm text-[#24292f] transition-colors hover:bg-[#24292f] hover:text-white dark:bg-[#24292f] dark:text-white dark:border-transparent"
            >
              <Github className="size-4" />
              GitHub
            </a>
          ) : null}
          {site.linkedin ? (
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#006699] px-3 py-2 text-sm text-[#006699] transition-colors hover:bg-[#0077b5] hover:text-white dark:bg-[#0077b5] dark:text-white dark:border-transparent"
            >
              <Linkedin className="size-4" />
              LinkedIn
            </a>
          ) : null}
        </div>

        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} {tl(site.name)}. {t("footer.rights")}
        </p>
      </div>
    </footer>
  );
}
