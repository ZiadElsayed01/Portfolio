import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

import { ProjectCard } from "@/features/projects/components/project-card";
import { PageShell } from "@/features/shared/components/page-shell";
import { SectionHeader } from "@/features/shared/components/section-header";
import { loadProjects } from "@/lib/api/content";
import { PROJECT_CATEGORIES, type ProjectCategory } from "@/lib/api/types";
import { pageMeta } from "@/lib/page-meta";
import { useI18n } from "@/lib/i18n";
import type { TranslationKey } from "@/lib/i18n/dictionaries";

export const Route = createFileRoute("/projects/")({
  loader: () => loadProjects(),
  head: ({ match }) => ({ meta: pageMeta("projects", match.context.getLocale()) }),
  component: ProjectsPage,
});

const CATEGORY_LABELS: Record<ProjectCategory, TranslationKey> = {
  team: "projects.category.team",
  freelance: "projects.category.freelance",
  personal: "projects.category.personal",
};

function ProjectsPage() {
  const { t } = useI18n();
  const projects = Route.useLoaderData();
  const [selected, setSelected] = useState<"all" | ProjectCategory>("all");

  const counts = {
    all: projects.length,
    team: projects.filter((p) => p.category === "team").length,
    freelance: projects.filter((p) => p.category === "freelance").length,
    personal: projects.filter((p) => p.category === "personal").length,
  };

  const visible =
    selected === "all" ? projects : projects.filter((project) => project.category === selected);

  const tabs: { id: "all" | ProjectCategory; label: string; count: number }[] = [
    { id: "all", label: t("projects.filter.all"), count: counts.all },
    ...PROJECT_CATEGORIES.filter((cat) => counts[cat] > 0).map((cat) => ({
      id: cat,
      label: t(CATEGORY_LABELS[cat]),
      count: counts[cat],
    })),
  ];

  return (
    <PageShell>
      <SectionHeader
        eyebrow={t("nav.projects")}
        title={t("projects.title")}
        subtitle={t("projects.subtitle")}
      />

      {tabs.length > 1 ? (
        <div
          role="tablist"
          aria-label={t("project.category")}
          className="mt-8 flex flex-wrap gap-2"
        >
          {tabs.map((tab) => {
            const active = selected === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelected(tab.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-muted/40 text-muted-foreground hover:border-primary/50 hover:text-foreground"
                }`}
              >
                {tab.label}
                <span className="text-xs tabular-nums opacity-80">{tab.count}</span>
              </button>
            );
          })}
        </div>
      ) : null}

      <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} as="h2" />
        ))}
      </div>
    </PageShell>
  );
}
