import { ExternalLink, ImageOff, Pencil } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { panelClass, QueryList } from "@/features/admin/components/admin-states";
import { DeleteButton } from "@/features/admin/components/delete-button";
import { projectBanner } from "@/features/admin/project-banner";
import { api } from "@/lib/api/client";
import type { ApiProject } from "@/lib/api/types";

export function ProjectsList({
  query,
  onEdit,
}: {
  query: { data: ApiProject[] | undefined; isPending: boolean; refetch: () => unknown };
  onEdit: (project: ApiProject) => void;
}) {
  return (
    <QueryList
      query={query}
      what="projects"
      empty={{ title: "No projects yet", hint: "Use New project to add your first one." }}
    >
      {(projects) => (
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project._id} project={project} onEdit={onEdit} />
          ))}
        </ul>
      )}
    </QueryList>
  );
}

function ProjectCard({
  project,
  onEdit,
}: {
  project: ApiProject;
  onEdit: (project: ApiProject) => void;
}) {
  const banner = projectBanner(project);
  const hidden = project.technologies.length - 4;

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
        {project.featured ? <Badge className="absolute top-2 left-2">Featured</Badge> : null}
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="min-w-0 text-base font-semibold break-words">{project.title}</h2>
          <span className="shrink-0 text-xs text-muted-foreground">{project.year}</span>
        </div>
        {project.description.en ? (
          <p className="line-clamp-2 text-sm text-muted-foreground">{project.description.en}</p>
        ) : null}
        {project.technologies.length ? (
          <ul className="mt-auto flex flex-wrap gap-1.5 pt-1">
            {project.technologies.slice(0, 4).map((technology) => (
              <li key={technology} className="rounded-md bg-muted px-2 py-1 text-xs">
                {technology}
              </li>
            ))}
            {hidden > 0 ? (
              <li className="px-1 py-1 text-xs text-muted-foreground">+{hidden} more</li>
            ) : null}
          </ul>
        ) : null}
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
