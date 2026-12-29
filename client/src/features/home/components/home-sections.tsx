import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Download,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";

import aboutAsset from "@/assets/about.webp";
import aboutSmallAsset from "@/assets/about-480.webp";
import aboutMediumAsset from "@/assets/about-720.webp";
import { Button } from "@/components/ui/button";
import type { ExperienceItem } from "@/features/experience/data";
import { ProjectCard } from "@/features/projects/components/project-card";
import type { Project } from "@/features/projects/data";
import { ContributionGraph } from "@/features/shared/components/contribution-graph";
import { Reveal } from "@/features/shared/components/reveal";
import { SectionHeader } from "@/features/shared/components/section-header";
import type { SkillGroup } from "@/features/skills/data";
import { useI18n } from "@/lib/i18n";
import { useSite } from "@/lib/site";
import { whatsappUrl } from "@/lib/site/settings";

export function HomeSections({
  projects,
  skills,
  experience,
}: {
  projects: Project[];
  skills: SkillGroup[];
  experience: ExperienceItem[];
}) {
  const { t, tl } = useI18n();
  const site = useSite();

  const featuredProjects = projects.filter((project) => project.featured);

  const contactDetails = [
    {
      icon: Mail,
      label: t("contact.email"),
      value: site.email,
      href: `mailto:${site.email}`,
    },
    {
      icon: MessageCircle,
      label: t("contact.phone"),
      value: site.phone,
      href: whatsappUrl(site.phone),
      whatsapp: true,
    },
    {
      icon: MapPin,
      label: t("contact.location"),
      value: tl(site.location),
    },
  ].filter((detail) => detail.value);

  return (
    <div className="space-y-0">
      <section
        id="about"
        className="mx-auto w-full max-w-7xl border-t border-border px-4 section-padding md:px-6"
      >
        <SectionHeader
          as="h2"
          eyebrow={t("nav.about")}
          title={t("about.title")}
          subtitle={tl(site.aboutSubtitle)}
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <Reveal>
            <div className="overflow-hidden rounded-[1.5rem] border border-border ember-glow">
              <img
                src={site.aboutImage || aboutAsset}
                srcSet={
                  site.aboutImage
                    ? undefined
                    : `${aboutSmallAsset} 480w, ${aboutMediumAsset} 720w, ${aboutAsset} 960w`
                }
                sizes="(min-width: 1024px) 460px, calc(100vw - 2rem)"
                alt={t("a11y.portrait")}
                loading="lazy"
                decoding="async"
                width={960}
                height={960}
                className="aspect-square size-full object-cover"
              />
            </div>
          </Reveal>

          <div className="space-y-4">
            <Reveal delay={0.05}>
              <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                {tl(site.bio1)}
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-base leading-relaxed text-muted-foreground md:text-lg">
                {tl(site.bio2)}
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="surface-panel p-6">
                <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-primary uppercase">
                  <GraduationCap className="size-4" />
                  {t("about.education")}
                </span>
                <h3 className="mt-3 font-display text-xl font-bold">{tl(site.degree)}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{tl(site.school)}</p>
                <div className="mt-4 flex flex-wrap gap-3 text-xs text-muted-foreground">
                  {tl(site.studyPeriod) ? (
                    <span className="rounded-full bg-muted px-3 py-1">{tl(site.studyPeriod)}</span>
                  ) : null}
                  {tl(site.gpa) ? (
                    <span className="rounded-full bg-muted px-3 py-1">{tl(site.gpa)}</span>
                  ) : null}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <Button asChild size="lg" className="rounded-full px-6 bg-primary text-white">
                <a
                  href="/Ziad-El-Sayed-Ibrahem-CV.pdf"
                  download="Ziad-El-Sayed-Ibrahem-CV.pdf"
                >
                  <Download className="size-4" />
                  {t("common.downloadCv")}
                </a>
              </Button>
            </Reveal>
          </div>
        </div>
      </section>

      <section
        id="experience"
        className="mx-auto w-full max-w-7xl border-t border-border px-4 section-padding md:px-6"
      >
        <SectionHeader
          as="h2"
          eyebrow={t("nav.experience")}
          title={t("experience.title")}
          subtitle={t("experience.subtitle")}
        />

        <ol className="mt-12 space-y-5 border-s border-border ps-6 md:ps-10">
          {experience.map((item, index) => (
            <li key={item.id} className="relative">
              <span className="absolute inset-s-[-1.9rem] top-1/2 size-3 -translate-y-1/2 rounded-full bg-primary ring-4 ring-background md:inset-s-[-2.9rem]" />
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
                        <h3 className="font-display text-xl font-bold">{tl(item.role)}</h3>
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
      </section>

      <section
        id="projects"
        className="mx-auto w-full max-w-7xl border-t border-border px-4 section-padding md:px-6"
      >
        <SectionHeader
          as="h2"
          eyebrow={t("nav.projects")}
          title={t("home.highlights")}
          subtitle={t("home.highlightsSub")}
        />
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={project.slug} project={project} index={index} />
          ))}
        </div>
        <div className="mt-10">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
          >
            {t("common.viewAll")}
            <ArrowRight className="size-4 rtl:rotate-180" />
          </Link>
        </div>
      </section>

      <section
        id="skills"
        className="mx-auto w-full max-w-7xl border-t border-border px-4 section-padding md:px-6"
      >
        <SectionHeader
          as="h2"
          eyebrow={t("nav.skills")}
          title={t("skills.title")}
          subtitle={t("skills.subtitle")}
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {skills.map((group, index) => (
            <Reveal key={group.id} delay={(index % 2) * 0.06}>
              <div className="surface-panel h-full p-6">
                <h3 className="font-display text-lg font-bold">{tl(group.title)}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-border bg-muted px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-8">
            <ContributionGraph />
          </div>
        </Reveal>
      </section>

      <section
        id="contact"
        className="mx-auto w-full max-w-7xl border-t border-border px-4 section-padding md:px-6"
      >
        <SectionHeader
          as="h2"
          eyebrow={t("nav.contact")}
          title={t("contact.title")}
          subtitle={t("contact.subtitle")}
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-4">
            {contactDetails.map((detail, index) => (
              <Reveal key={detail.label} delay={index * 0.05}>
                <div className="surface-panel flex items-center gap-4 p-5">
                  <span
                    className={`grid size-11 shrink-0 place-items-center rounded-full ${detail.whatsapp ? "bg-[#25D366]/12 text-[#25D366]" : "bg-primary/12 text-primary"}`}
                  >
                    <detail.icon className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs tracking-wide text-muted-foreground uppercase">
                      {detail.label}
                    </p>
                    {detail.href ? (
                      <a
                        href={detail.href}
                        target="_blank"
                        rel="noreferrer"
                        className={`block truncate text-sm font-semibold ${detail.whatsapp ? "hover:text-[#25D366]" : "hover:text-primary"}`}
                        dir="ltr"
                      >
                        {detail.value}
                      </a>
                    ) : (
                      <p className="text-sm font-semibold">{detail.value}</p>
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.1}>
            <div className="surface-panel p-6">
              <p className="text-base leading-relaxed text-muted-foreground">
                {t("contact.outro")}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                {site.github ? (
                  <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-[#24292f] text-[#24292f] hover:bg-[#24292f] hover:text-white dark:bg-[#24292f] dark:text-white dark:border-transparent"
                  >
                    <a href={site.github} target="_blank" rel="noreferrer">
                      <Github className="size-4" />
                      GitHub
                    </a>
                  </Button>
                ) : null}
                {site.linkedin ? (
                  <Button
                    asChild
                    variant="outline"
                    className="rounded-full border-[#006699] text-[#006699] hover:bg-[#0077b5] hover:text-white dark:bg-[#0077b5] dark:text-white dark:border-transparent"
                  >
                    <a href={site.linkedin} target="_blank" rel="noreferrer">
                      <Linkedin className="size-4" />
                      LinkedIn
                    </a>
                  </Button>
                ) : null}
                <Button asChild className="rounded-full">
                  <a href={`mailto:${site.email}`}>
                    <Mail className="size-4" />
                    {t("contact.sendEmail")}
                  </a>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
