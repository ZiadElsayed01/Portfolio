import { ChevronLeft, ChevronRight, ExternalLink, ImageOff, Lock, Pencil } from "lucide-react";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { panelClass, QueryList } from "@/features/admin/components/admin-states";
import { DeleteButton } from "@/features/admin/components/delete-button";
import { projectBanner } from "@/features/admin/project-banner";
import { api } from "@/lib/api/client";
import type { ApiProject, ProjectCategory } from "@/lib/api/types";

const PAGE_SIZE = 6;

const CATEGORY_LABELS: Record<ProjectCategory, string> = {
  team: "Team",
  freelance: "Freelance",
  personal: "Personal",
};

export function ProjectsList({
  query,
  onEdit,
}: {
  query: { data: ApiProject[] | undefined; isPending: boolean; refetch: () => unknown };
  onEdit: (project: ApiProject) => void;
}) {
  const [page, setPage] = useState(1);

  return (
    <QueryList
      query={query}
      what="projects"
      empty={{ title: "No projects yet", hint: "Use New project to add your first one." }}
    >
      {(projects) => {
        const totalPages = Math.max(1, Math.ceil(projects.length / PAGE_SIZE));
        const currentPage = Math.min(page, totalPages);
        const startIndex = (currentPage - 1) * PAGE_SIZE;
        const pageItems = projects.slice(startIndex, startIndex + PAGE_SIZE);
        const rangeStart = startIndex + 1;
        const rangeEnd = Math.min(startIndex + PAGE_SIZE, projects.length);

        return (
          <div className="space-y-6">
            <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
              {pageItems.map((project, index) => (
                <ProjectCard
                  key={project._id}
                  project={project}
                  rank={startIndex + index + 1}
                  onEdit={onEdit}
                />
              ))}
            </ul>

            {totalPages > 1 ? (
              <nav
                aria-label="Projects pagination"
                className={`${panelClass} flex flex-wrap items-center justify-between gap-3 px-4 py-3`}
              >
                <p className="text-xs text-muted-foreground tabular-nums">
                  Showing {rangeStart}–{rangeEnd} of {projects.length} projects
                </p>

                <div className="flex items-center gap-1.5">
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={currentPage <= 1}
                    onClick={() => setPage(currentPage - 1)}
                    aria-label="Previous page"
                  >
                    <ChevronLeft className="size-4" aria-hidden />
                    Prev
                  </Button>

                  <div className="flex items-center gap-1">
                    {Array.from({ length: totalPages }, (_, index) => {
                      const pageNumber = index + 1;
                      const active = pageNumber === currentPage;
                      return (
                        <Button
                          key={pageNumber}
                          type="button"
                          variant={active ? "default" : "ghost"}
                          size="sm"
                          className="min-w-8 px-2.5 tabular-nums"
                          aria-current={active ? "page" : undefined}
                          onClick={() => setPage(pageNumber)}
                        >
                          {pageNumber}
                        </Button>
                      );
                    })}
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    disabled={currentPage >= totalPages}
                    onClick={() => setPage(currentPage + 1)}
                    aria-label="Next page"
                  >
                    Next
                    <ChevronRight className="size-4" aria-hidden />
                  </Button>
                </div>
              </nav>
            ) : null}
          </div>
        );
      }}
    </QueryList>
  );
}

function ProjectCard({
  project,
  rank,
  onEdit,
}: {
  project: ApiProject;
  rank: number;
  onEdit: (project: ApiProject) => void;
}) {
  const banner = projectBanner(project);
  const visibleTechs = project.technologies.slice(0, 3);
  const hidden = project.technologies.length - visibleTechs.length;

  return (
    <li className={`${panelClass} flex flex-col overflow-hidden`}>
      <div className="relative aspect-video shrink-0 border-b border-border/50 bg-muted">
        {banner ? (
          <img
            src={banner}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 size-full object-cover object-top"
          />
        ) : (
          <span className="grid size-full place-items-center text-muted-foreground">
            <ImageOff className="size-6" aria-hidden />
          </span>
        )}
        <div className="absolute top-2 left-2 flex flex-wrap gap-1.5">
          {project.featured ? <Badge>Featured</Badge> : null}
          {project.category ? (
            <Badge variant="secondary">{CATEGORY_LABELS[project.category]}</Badge>
          ) : null}
          {project.privateDashboard ? (
            <Badge variant="secondary" className="gap-1">
              <Lock className="size-3" aria-hidden />
              Private dashboard
            </Badge>
          ) : null}
        </div>
        <span
          title={`Display priority #${rank}`}
          className="absolute top-2 right-2 rounded-md bg-background/85 px-2 py-0.5 text-xs font-semibold tabular-nums backdrop-blur"
        >
          #{rank}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-4">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="min-w-0 truncate text-base font-semibold" title={project.title}>
            {project.title}
          </h2>
          <span className="shrink-0 text-xs text-muted-foreground">{project.year}</span>
        </div>
        <p className="line-clamp-2 min-h-10 text-sm leading-5 text-muted-foreground">
          {project.description.en || "\u00a0"}
        </p>
        <ul className="flex h-7 items-center gap-1.5 overflow-hidden">
          {visibleTechs.map((technology) => (
            <li
              key={technology}
              title={technology}
              className="min-w-0 truncate rounded-md bg-muted px-2 py-1 text-xs leading-none whitespace-nowrap"
            >
              {technology}
            </li>
          ))}
          {hidden > 0 ? (
            <li className="shrink-0 px-1 py-1 text-xs leading-none whitespace-nowrap text-muted-foreground">
              +{hidden}
            </li>
          ) : null}
        </ul>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-border/50 px-2 py-1.5">
        <Button asChild variant="ghost" size="sm" className="h-10">
          <a
            href={`/projects/${project.slug}`}
            target="_blank"
            rel="noreferrer"
            aria-label={`View ${project.title} on the site`}
          >
            <ExternalLink aria-hidden />
            View
          </a>
        </Button>
        <div className="flex">
          <Button
            variant="ghost"
            size="icon"
            className="size-10"
            onClick={() => onEdit(project)}
            aria-label={`Edit ${project.title}`}
            title="Edit"
          >
            <Pencil aria-hidden />
          </Button>
          <DeleteButton
            name={`project “${project.title}”`}
            queryKey="projects"
            onDelete={() => api.deleteProject(project._id)}
          />
        </div>
      </div>
    </li>
  );
}
