import { Link } from "@tanstack/react-router";
import type { CSSProperties } from "react";
import { Github, Linkedin, Mail, MessageCircle } from "lucide-react";

import heroAsset from "@/assets/hero.webp";
import heroSmallAsset from "@/assets/hero-480.webp";
import { Button } from "@/components/ui/button";
import { contactInfo } from "@/features/contact/data";
import { useI18n } from "@/lib/i18n";

const rise = (delay: number) => ({ "--rise-delay": `${delay}s` }) as CSSProperties;

export function Hero({ projectCount }: { projectCount: number }) {
  const { t } = useI18n();

  const stats = [
    { value: "React | Next", label: t("home.stat.stack") },
    { value: "1+", label: t("home.stat.years") },
    { value: `${projectCount}`, label: t("home.stat.projects") },
  ];

  return (
    <section className="relative overflow-hidden border-border">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-60" aria-hidden />
      <div className="pointer-events-none absolute inset-0 veil" aria-hidden />

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-12 px-5 py-20 md:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:py-28">
        <div>
          <p
            style={rise(0)}
            className="animate-rise text-sm font-semibold tracking-[0.24em] text-primary uppercase"
          >
            {t("home.greeting")}
          </p>

          <h1
            style={rise(0.05)}
            className="animate-rise mt-4 text-5xl leading-[0.95] font-extrabold text-balance md:text-7xl"
          >
            {t("home.name")}
          </h1>

          <p
            style={rise(0.12)}
            className="animate-rise mt-3 font-display text-2xl font-bold text-ember-gradient md:text-3xl"
          >
            {t("home.role")}
          </p>

          <p
            style={rise(0.18)}
            className="animate-rise mt-6 max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg"
          >
            {t("home.tagline")}
          </p>

          <div style={rise(0.24)} className="animate-rise mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg" className="rounded-full px-6 bg-primary text-white">
              <a href={contactInfo.whatsapp} target="_blank" rel="noreferrer">
                {t("home.cta.contact")}
                <MessageCircle className="size-4" />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full px-6">
              <Link to="/projects">{t("home.cta.projects")}</Link>
            </Button>

            <div className="flex items-center gap-2 ps-1">
              <a
                href={contactInfo.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="grid size-10 place-items-center rounded-full border border-[#24292f] text-[#24292f] transition-colors hover:bg-[#24292f] hover:text-white dark:bg-[#24292f] dark:text-white dark:border-transparent"
              >
                <Github className="size-4" />
              </a>
              <a
                href={contactInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="grid size-10 place-items-center rounded-full border border-[#006699] text-[#006699] transition-colors hover:bg-[#0077b5] hover:text-white dark:bg-[#0077b5] dark:text-white dark:border-transparent"
              >
                <Linkedin className="size-4" />
              </a>
              <a
                href={`mailto:${contactInfo.email}`}
                aria-label={t("contact.email")}
                className="grid size-10 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
              >
                <Mail className="size-4" />
              </a>
            </div>
          </div>

          <dl
            style={rise(0.3)}
            className="animate-rise mt-12 grid max-w-lg grid-cols-3 gap-4 border-t border-border pt-6"
          >
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col-reverse justify-end">
                <dt className="mt-1 text-xs text-muted-foreground">{stat.label}</dt>
                <dd className="font-display text-xl font-extrabold text-balance md:text-2xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-md animate-settle">
          <div className="absolute -inset-4 rounded-[2rem] bg-primary/12 blur-2xl" aria-hidden />
          <div className="relative overflow-hidden rounded-[1.75rem] border border-border ember-glow">
            <img
              src={heroAsset}
              srcSet={`${heroSmallAsset} 480w, ${heroAsset} 960w`}
              sizes="(min-width: 480px) 448px, calc(100vw - 2.5rem)"
              alt={t("a11y.portrait")}
              fetchPriority="high"
              width={960}
              height={960}
              className="size-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-background/85 to-transparent p-5">
              <p className="font-display text-sm font-bold">{t("contact.locationValue")}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
