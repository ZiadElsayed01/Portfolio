import { Link } from "@tanstack/react-router";
import { ArrowRight, Briefcase, User, Users } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { getProjectTitle, type Project } from "../data";
import { Reveal } from "@/features/shared/components/reveal";
import { useI18n } from "@/lib/i18n";
import type { ProjectCategory } from "@/lib/api/types";
import type { TranslationKey } from "@/lib/i18n/dictionaries";

const CATEGORY_META: Record<ProjectCategory, { key: TranslationKey; icon: typeof Users }> = {
  team: { key: "projects.category.team", icon: Users },
  freelance: { key: "projects.category.freelance", icon: Briefcase },
  personal: { key: "projects.category.personal", icon: User },
};

export function ProjectCard({
  project,
  index = 0,
  as: Heading = "h3",
}: {
  project: Project;
  index?: number;
  as?: "h2" | "h3";
}) {
  const { locale, t, tl } = useI18n();
  const displayTitle = getProjectTitle(project, locale);
  const categoryMeta = project.category ? CATEGORY_META[project.category] : null;
  const CategoryIcon = categoryMeta?.icon;

  return (
    <Reveal delay={(index % 3) * 0.08} className="h-full">
      <article className="group surface-panel flex h-full flex-col overflow-hidden">
        <Link
          to="/projects/$slug"
          params={{ slug: project.slug }}
          className="relative block aspect-video overflow-hidden bg-muted"
          tabIndex={-1}
          aria-hidden
        >
          {project.banner ? (
            <img
              src={project.banner}
              alt=""
              loading="lazy"
              decoding="async"
              width={1280}
              height={720}
              className="size-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
          ) : null}
          {categoryMeta && CategoryIcon ? (
            <span className="absolute top-3 inset-s-3 inline-flex items-center gap-1.5 rounded-full bg-background/88 px-2.5 py-1 text-[11px] font-semibold backdrop-blur">
              <CategoryIcon className="size-3 text-primary" aria-hidden />
              {t(categoryMeta.key)}
            </span>
          ) : null}
          <span className="absolute top-3 inset-e-3 rounded-full bg-background/85 px-2.5 py-1 text-[11px] font-semibold backdrop-blur">
            {project.year}
          </span>
        </Link>

        <div className="flex flex-1 flex-col p-5">
          <Heading className="truncate font-display text-xl font-bold" title={displayTitle}>
            {displayTitle}
          </Heading>
          <p className="mt-2 line-clamp-2 min-h-10 text-sm leading-5 text-muted-foreground">
            {tl(project.description)}
          </p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 5).map((tech) => (
              <Badge key={tech} variant="secondary" className="rounded-full font-normal">
                {tech}
              </Badge>
            ))}
            {project.technologies.length > 5 ? (
              <Badge variant="outline" className="rounded-full font-normal">
                +{project.technologies.length - 5}
              </Badge>
            ) : null}
          </div>

          <Link
            to="/projects/$slug"
            params={{ slug: project.slug }}
            className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-primary"
          >
            {t("projects.details")}
            <span className="sr-only">: {displayTitle}</span>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
          </Link>
        </div>
      </article>
    </Reveal>
  );
}
