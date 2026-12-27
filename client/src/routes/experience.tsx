import { createFileRoute } from "@tanstack/react-router";

import { loadExperience } from "@/lib/api/content";
import { pageMeta } from "@/lib/page-meta";
import { PageShell } from "@/features/shared/components/page-shell";
import { Reveal } from "@/features/shared/components/reveal";
import { SectionHeader } from "@/features/shared/components/section-header";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/experience")({
  loader: () => loadExperience(),
  head: ({ match }) => ({ meta: pageMeta("experience", match.context.getLocale()) }),
  component: ExperiencePage,
});

function ExperiencePage() {
  const { t, tl } = useI18n();
  const experiences = Route.useLoaderData();

  return (
    <PageShell>
      <SectionHeader
        eyebrow={t("nav.experience")}
        title={t("experience.title")}
        subtitle={t("experience.subtitle")}
      />

      <ol className="mt-12 space-y-5 border-s border-border ps-6 md:ps-10">
        {experiences.map((item, index) => (
          <li key={item.id} className="relative">
            <span
              className="absolute inset-s-[-1.9rem] top-1/2 size-3 -translate-y-1/2 rounded-full bg-primary ring-4 ring-background md:inset-s-[-2.9rem]"
              aria-hidden
            />
            <Reveal delay={index * 0.05}>
              <article className="surface-panel p-6">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:gap-6">
                  {item.logo ? (
                    <div className="size-28 shrink-0 overflow-hidden rounded-2xl border border-border/70 bg-muted shadow-sm sm:size-36">
                      <img
                        src={item.logo}
                        alt={item.company}
                        loading="lazy"
                        decoding="async"
                        width={144}
                        height={144}
                        className="size-full object-cover"
                      />
                    </div>
                  ) : (
                    <div
                      aria-hidden
                      className="grid size-28 shrink-0 place-items-center rounded-2xl border border-border/70 bg-primary/10 font-display text-3xl font-bold text-primary sm:size-36 sm:text-4xl"
                    >
                      {item.company.slice(0, 1).toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h2 className="font-display text-xl font-bold">{tl(item.role)}</h2>
                      <span className="text-xs text-muted-foreground">{tl(item.period)}</span>
                    </div>
                    <p className="mt-1 text-sm font-semibold text-primary">
                      {item.company}
                      <span className="ms-2 rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                        {tl(item.type)}
                      </span>
                    </p>
                    <ul className="mt-4 space-y-2">
                      {item.bullets.map((bullet) => (
                        <li
                          key={bullet.en}
                          className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                        >
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary/70" />
                          {tl(bullet)}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          </li>
        ))}
      </ol>
    </PageShell>
  );
}
