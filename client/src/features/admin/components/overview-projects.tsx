import { useMutation, useQueryClient } from "@tanstack/react-query";
import {
  ArrowDown,
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Globe,
  Lock,
  Search,
  Star,
} from "lucide-react";
import { useMemo, useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { panelClass, QueryList } from "@/features/admin/components/admin-states";
import { ProjectThumb } from "@/features/admin/components/project-thumb";
import { notify } from "@/features/admin/notify";
import { api } from "@/lib/api/client";
import type { ApiProject } from "@/lib/api/types";

type FilterMode = "all" | "featured" | "private";
const PAGE_SIZE = 4;

export function OverviewProjects({
  query,
}: {
  query: { data: ApiProject[] | undefined; isPending: boolean; refetch: () => unknown };
}) {
  const queryClient = useQueryClient();
  const [filter, setFilter] = useState<FilterMode>("all");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const toggleFeatured = useMutation({
    mutationFn: ({ project, featured }: { project: ApiProject; featured: boolean }) =>
      api.updateProject(project._id, { featured }),
    onSuccess: (updated) => {
      queryClient.setQueryData<ApiProject[]>(["projects"], (current) =>
        current?.map((item) => (item._id === updated._id ? updated : item)),
      );
      notify.success(
        updated.featured ? "Pinned to Home" : "Removed from Home",
        updated.title,
      );
    },
    onError: (err) => {
      notify.error(
        "Could not update project",
        err instanceof Error ? err.message : "Try again.",
      );
    },
  });

  const reorder = useMutation({
    mutationFn: (ids: string[]) => api.reorderProjects(ids),
    onSuccess: (updated) => {
      queryClient.setQueryData(["projects"], updated);
      notify.success("Order updated", "Project priority saved.");
    },
    onError: (err) => {
      notify.error(
        "Could not reorder",
        err instanceof Error ? err.message : "Try again.",
      );
    },
  });

  function moveProject(all: ApiProject[], id: string, delta: -1 | 1) {
    const index = all.findIndex((item) => item._id === id);
    const target = index + delta;
    if (index < 0 || target < 0 || target >= all.length) return;
    const next = all.slice();
    const [moved] = next.splice(index, 1);
    if (!moved) return;
    next.splice(target, 0, moved);
    reorder.mutate(next.map((item) => item._id));
  }

  return (
    <QueryList
      query={query}
      what="projects"
      empty={{ title: "No projects yet", hint: "Add your first one from Projects." }}
    >
      {(all) => (
        <OverviewProjectsBody
          all={all}
          filter={filter}
          search={search}
          page={page}
          busy={toggleFeatured.isPending || reorder.isPending}
          onFilter={(next) => {
            setFilter(next);
            setPage(1);
          }}
          onSearch={(next) => {
            setSearch(next);
            setPage(1);
          }}
          onPage={setPage}
          onToggleFeatured={(project) =>
            toggleFeatured.mutate({ project, featured: !project.featured })
          }
          onMove={(id, delta) => moveProject(all, id, delta)}
        />
      )}
    </QueryList>
  );
}

function OverviewProjectsBody({
  all,
  filter,
  search,
  page,
  busy,
  onFilter,
  onSearch,
  onPage,
  onToggleFeatured,
  onMove,
}: {
  all: ApiProject[];
  filter: FilterMode;
  search: string;
  page: number;
  busy: boolean;
  onFilter: (filter: FilterMode) => void;
  onSearch: (value: string) => void;
  onPage: (page: number) => void;
  onToggleFeatured: (project: ApiProject) => void;
  onMove: (id: string, delta: -1 | 1) => void;
}) {
  const rankMap = useMemo(
    () => new Map(all.map((project, index) => [project._id, index])),
    [all],
  );

  const featuredCount = all.filter((project) => project.featured).length;
  const privateCount = all.filter((project) => project.privateDashboard).length;

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return all.filter((project) => {
      if (filter === "featured" && !project.featured) return false;
      if (filter === "private" && !project.privateDashboard) return false;
      if (!q) return true;
      return (
        project.title.toLowerCase().includes(q) ||
        (project.titleAr ?? "").toLowerCase().includes(q) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(q))
      );
    });
  }, [all, filter, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * PAGE_SIZE;
  const pageItems = filtered.slice(start, start + PAGE_SIZE);
  const canReorder = filter === "all" && !search.trim();

  const tabs: { id: FilterMode; label: string; count: number }[] = [
    { id: "all", label: "All", count: all.length },
    { id: "featured", label: "Featured", count: featuredCount },
    { id: "private", label: "Private", count: privateCount },
  ];

  return (
    <div className={`${panelClass} overflow-hidden`}>
      {/* Interactive toolbar: filter tabs + quick search */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/50 bg-muted/25 px-3 py-2.5">
        <div className="flex items-center gap-1" role="tablist" aria-label="Filter projects">
          {tabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onFilter(tab.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition-colors ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-accent hover:text-foreground"
                }`}
              >
                {tab.label}
                <span className="tabular-nums opacity-80">{tab.count}</span>
              </button>
            );
          })}
        </div>

        <div className="relative w-full sm:w-44">
          <Search
            className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-muted-foreground"
            aria-hidden
          />
          <Input
            value={search}
            onChange={(event) => onSearch(event.target.value)}
            placeholder="Filter projects..."
            aria-label="Filter projects"
            className="h-8 rounded-full bg-background pl-8 text-xs"
          />
        </div>
      </div>

      {pageItems.length === 0 ? (
        <div className="px-4 py-10 text-center text-sm text-muted-foreground">
          No projects match your filter.
        </div>
      ) : (
        <ul className="divide-y divide-border/40">
          {pageItems.map((project) => {
            const globalIndex = rankMap.get(project._id) ?? 0;
            return (
              <li
                key={project._id}
                className="group flex items-center gap-3 p-3 transition-colors hover:bg-accent/40"
              >
                <span
                  title={`Priority #${globalIndex + 1}`}
                  className="grid size-6 shrink-0 place-items-center rounded-md bg-muted text-[11px] font-semibold text-muted-foreground tabular-nums"
                >
                  #{globalIndex + 1}
                </span>

                <a
                  href={`/projects/${project.slug}`}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 overflow-hidden rounded-lg ring-offset-background transition-transform group-hover:scale-[1.03]"
                  aria-label={`Open ${project.title} page`}
                >
                  <ProjectThumb project={project} />
                </a>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <a
                      href={`/projects/${project.slug}`}
                      target="_blank"
                      rel="noreferrer"
                      className="truncate text-sm font-semibold hover:text-primary"
                    >
                      {project.title}
                    </a>
                    {project.privateDashboard ? (
                      <Lock
                        className="size-3 shrink-0 text-muted-foreground"
                        aria-label="Private dashboard"
                      />
                    ) : null}
                  </div>
                  <div className="mt-1 flex items-center gap-1.5 overflow-hidden">
                    <span className="shrink-0 text-xs text-muted-foreground tabular-nums">
                      {project.year}
                    </span>
                    {project.technologies.slice(0, 2).map((tech) => (
                      <Badge
                        key={tech}
                        variant="secondary"
                        className="max-w-24 truncate rounded-md px-1.5 py-0 text-[10px] font-normal"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Quick interactive controls */}
                <div className="flex shrink-0 items-center gap-0.5">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="size-8"
                    disabled={busy}
                    onClick={() => onToggleFeatured(project)}
                    aria-label={
                      project.featured
                        ? `Remove ${project.title} from Home`
                        : `Feature ${project.title} on Home`
                    }
                    title={project.featured ? "Featured on Home (click to unpin)" : "Pin to Home"}
                  >
                    <Star
                      className={`size-4 transition-colors ${
                        project.featured
                          ? "fill-amber-500 text-amber-500"
                          : "text-muted-foreground"
                      }`}
                      aria-hidden
                    />
                  </Button>

                  {canReorder ? (
                    <>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="size-8"
                        disabled={busy || globalIndex === 0}
                        onClick={() => onMove(project._id, -1)}
                        aria-label={`Move ${project.title} up`}
                        title="Move up"
                      >
                        <ArrowUp className="size-3.5" aria-hidden />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="size-8"
                        disabled={busy || globalIndex === all.length - 1}
                        onClick={() => onMove(project._id, 1)}
                        aria-label={`Move ${project.title} down`}
                        title="Move down"
                      >
                        <ArrowDown className="size-3.5" aria-hidden />
                      </Button>
                    </>
                  ) : null}

                  {project.demo ? (
                    <Button
                      asChild
                      variant="ghost"
                      size="icon"
                      className="size-8"
                      title="Open live demo"
                    >
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`Open ${project.title} live demo`}
                      >
                        <Globe className="size-3.5" aria-hidden />
                      </a>
                    </Button>
                  ) : null}

                  <Button
                    asChild
                    variant="ghost"
                    size="icon"
                    className="size-8"
                    title="View on portfolio"
                  >
                    <a
                      href={`/projects/${project.slug}`}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.title} on portfolio`}
                    >
                      <ExternalLink className="size-3.5" aria-hidden />
                    </a>
                  </Button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {/* Compact pagination footer */}
      {totalPages > 1 ? (
        <div className="flex items-center justify-between gap-2 border-t border-border/50 bg-muted/20 px-3 py-2 text-xs text-muted-foreground">
          <span className="tabular-nums">
            {start + 1}–{Math.min(start + PAGE_SIZE, filtered.length)} of {filtered.length}
          </span>
          <div className="flex items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-7"
              disabled={currentPage <= 1}
              onClick={() => onPage(currentPage - 1)}
              aria-label="Previous projects page"
            >
              <ChevronLeft className="size-4" aria-hidden />
            </Button>
            <span className="px-1 font-medium tabular-nums">
              {currentPage} / {totalPages}
            </span>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="size-7"
              disabled={currentPage >= totalPages}
              onClick={() => onPage(currentPage + 1)}
              aria-label="Next projects page"
            >
              <ChevronRight className="size-4" aria-hidden />
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
