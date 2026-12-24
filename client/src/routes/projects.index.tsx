import { createFileRoute } from "@tanstack/react-router";

import { ProjectCard } from "@/features/projects/components/project-card";
import { PageShell } from "@/features/shared/components/page-shell";
import { SectionHeader } from "@/features/shared/components/section-header";
import { loadProjects } from "@/lib/api/content";
import { pageMeta } from "@/lib/page-meta";
import { useI18n } from "@/lib/i18n";

export const Route = createFileRoute("/projects/")({
  loader: () => loadProjects(),
  head: ({ match }) => ({ meta: pageMeta("projects", match.context.getLocale()) }),
  component: ProjectsPage,
});

function ProjectsPage() {
  const { t } = useI18n();
  const projects = Route.useLoaderData();

  return (
    <PageShell>
      <SectionHeader
        eyebrow={t("nav.projects")}
        title={t("projects.title")}
        subtitle={t("projects.subtitle")}
      />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <ProjectCard key={project.slug} project={project} index={index} as="h2" />
        ))}
      </div>
    </PageShell>
  );
}
