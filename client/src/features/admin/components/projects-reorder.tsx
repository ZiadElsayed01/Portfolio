import { ArrowDown, ArrowUp, ArrowUpToLine, GripVertical, RotateCcw } from "lucide-react";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { panelClass } from "@/features/admin/components/admin-states";
import { ProjectThumb } from "@/features/admin/components/project-thumb";
import type { ApiProject } from "@/lib/api/types";

function moveItem<T>(list: T[], from: number, to: number): T[] {
  if (from === to || from < 0 || to < 0 || from >= list.length || to >= list.length) {
    return list;
  }
  const next = list.slice();
  const [moved] = next.splice(from, 1);
  if (moved === undefined) return list;
  next.splice(to, 0, moved);
  return next;
}

export function ProjectsReorder({
  projects,
  saving,
  error,
  onSave,
  onCancel,
}: {
  projects: ApiProject[];
  saving: boolean;
  error: string;
  onSave: (ids: string[]) => void;
  onCancel: () => void;
}) {
  const [items, setItems] = useState<ApiProject[]>(() => projects);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);

  const initialIds = projects.map((project) => project._id).join(",");
  const currentIds = items.map((project) => project._id).join(",");
  const dirty = currentIds !== initialIds;

  function handleDrop(targetIndex: number) {
    if (dragIndex !== null && dragIndex !== targetIndex) {
      setItems((current) => moveItem(current, dragIndex, targetIndex));
    }
    setDragIndex(null);
    setOverIndex(null);
  }

  return (
    <div className="space-y-4">
      <div
        className={`${panelClass} flex flex-wrap items-center justify-between gap-3 px-4 py-3`}
      >
        <p className="text-sm text-muted-foreground">
          Drag projects or use the arrow buttons to set their display priority on the Home and
          Projects pages (#1 appears first).
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            disabled={!dirty || saving}
            onClick={() => setItems(projects)}
          >
            <RotateCcw className="size-4" aria-hidden />
            Reset
          </Button>
          <Button type="button" variant="outline" size="sm" disabled={saving} onClick={onCancel}>
            Cancel
          </Button>
          <Button
            type="button"
            size="sm"
            disabled={!dirty || saving}
            onClick={() => onSave(items.map((item) => item._id))}
          >
            {saving ? "Saving..." : "Save order"}
          </Button>
        </div>
      </div>

      {error ? (
        <p role="alert" className="text-sm text-destructive">
          {error}
        </p>
      ) : null}

      <ol className={`${panelClass} divide-y divide-border/50 overflow-hidden`}>
        {items.map((project, index) => {
          const isDragging = dragIndex === index;
          const isDropTarget = overIndex === index && dragIndex !== null && dragIndex !== index;

          return (
            <li
              key={project._id}
              draggable
              onDragStart={(event) => {
                setDragIndex(index);
                event.dataTransfer.effectAllowed = "move";
                event.dataTransfer.setData("text/plain", project._id);
              }}
              onDragOver={(event) => {
                event.preventDefault();
                event.dataTransfer.dropEffect = "move";
                if (overIndex !== index) setOverIndex(index);
              }}
              onDragLeave={() => {
                if (overIndex === index) setOverIndex(null);
              }}
              onDrop={(event) => {
                event.preventDefault();
                handleDrop(index);
              }}
              onDragEnd={() => {
                setDragIndex(null);
                setOverIndex(null);
              }}
              className={`flex items-center gap-3 px-3 py-2.5 transition-colors select-none ${
                isDragging ? "opacity-40" : ""
              } ${isDropTarget ? "bg-primary/10 ring-2 ring-inset ring-primary/50" : "hover:bg-accent/40"}`}
            >
              <span
                className="cursor-grab text-muted-foreground active:cursor-grabbing"
                title="Drag to reorder"
                aria-hidden
              >
                <GripVertical className="size-4" />
              </span>

              <span className="grid size-7 shrink-0 place-items-center rounded-md bg-muted text-xs font-semibold tabular-nums">
                #{index + 1}
              </span>

              <ProjectThumb project={project} />

              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="truncate text-sm font-semibold">{project.title}</span>
                  {project.titleAr ? (
                    <span className="truncate text-xs text-muted-foreground" dir="rtl">
                      ({project.titleAr})
                    </span>
                  ) : null}
                  {project.featured ? (
                    <Badge variant="secondary" className="text-[11px]">
                      Featured
                    </Badge>
                  ) : null}
                </div>
                <p className="text-xs text-muted-foreground">
                  {project.year} · /{project.slug}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="size-8"
                  disabled={index === 0 || saving}
                  onClick={() => setItems((current) => moveItem(current, index, 0))}
                  aria-label={`Move ${project.title} to top`}
                  title="Move to top"
                >
                  <ArrowUpToLine className="size-4" aria-hidden />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="size-8"
                  disabled={index === 0 || saving}
                  onClick={() => setItems((current) => moveItem(current, index, index - 1))}
                  aria-label={`Move ${project.title} up`}
                  title="Move up"
                >
                  <ArrowUp className="size-4" aria-hidden />
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="size-8"
                  disabled={index === items.length - 1 || saving}
                  onClick={() => setItems((current) => moveItem(current, index, index + 1))}
                  aria-label={`Move ${project.title} down`}
                  title="Move down"
                >
                  <ArrowDown className="size-4" aria-hidden />
                </Button>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
