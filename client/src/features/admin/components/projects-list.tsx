import { ExternalLink, Pencil } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { panelClass, QueryList } from "@/features/admin/components/admin-states";
import { DeleteButton } from "@/features/admin/components/delete-button";
import { ProjectThumb } from "@/features/admin/components/project-thumb";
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
        <ul className={`${panelClass} divide-y divide-border/40`}>
          {projects.map((project) => (
            <li
              key={project._id}
              className="flex flex-wrap items-center gap-x-3 gap-y-1 p-3 sm:flex-nowrap"
            >
              <ProjectThumb project={project} />
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <h2 className="text-sm font-semibold break-words">{project.title}</h2>
                  {project.featured ? <Badge>Featured</Badge> : null}
                </div>
                <p className="mt-0.5 truncate text-xs text-muted-foreground">
                  {[project.year, project.technologies.slice(0, 4).join(", ")]
                    .filter(Boolean)
                    .join(" — ")}
                </p>
              </div>
              <div className="flex w-full shrink-0 justify-end sm:w-auto">
                <Button asChild variant="ghost" size="icon" className="size-10">
                  <a
                    href={`/projects/${project.slug}`}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`View ${project.title} on the site`}
                    title="View on site"
                  >
                    <ExternalLink aria-hidden />
                  </a>
                </Button>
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
            </li>
          ))}
        </ul>
      )}
    </QueryList>
  );
}
