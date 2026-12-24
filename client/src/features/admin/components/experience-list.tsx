import { Pencil } from "lucide-react";

import { Button } from "@/components/ui/button";
import { panelClass, QueryList } from "@/features/admin/components/admin-states";
import { DeleteButton } from "@/features/admin/components/delete-button";
import { api } from "@/lib/api/client";
import type { ApiExperience } from "@/lib/api/types";

export function ExperienceList({
  query,
  onEdit,
}: {
  query: { data: ApiExperience[] | undefined; isPending: boolean; refetch: () => unknown };
  onEdit: (entry: ApiExperience) => void;
}) {
  return (
    <QueryList
      query={query}
      what="experience"
      empty={{ title: "No experience entries yet", hint: "Use New entry to add your first role." }}
    >
      {(entries) => (
        // A timeline, because the entries are a history in the order the site shows them.
        <ol className="ms-2 space-y-3 border-s border-border/60">
          {entries.map((entry) => (
            <li key={entry._id} className="relative ps-5">
              <span
                aria-hidden
                className="absolute top-6 -start-[5px] size-2.5 rounded-full bg-primary"
              />
              <div className={`${panelClass} flex items-start justify-between gap-2 p-4`}>
                <div className="min-w-0">
                  <h2 className="text-sm font-semibold">{entry.role.en || entry.id}</h2>
                  <p className="text-sm">{entry.company}</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {[entry.period.en, entry.type.en].filter(Boolean).join(" — ")}
                  </p>
                  {entry.bullets.length > 0 ? (
                    <ul className="mt-3 list-disc space-y-1 ps-4 text-xs text-muted-foreground">
                      {entry.bullets.map((bullet, index) => (
                        <li key={index}>{bullet.en || bullet.ar}</li>
                      ))}
                    </ul>
                  ) : null}
                </div>
                <div className="flex shrink-0">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-10"
                    onClick={() => onEdit(entry)}
                    aria-label={`Edit ${entry.role.en} at ${entry.company}`}
                    title="Edit"
                  >
                    <Pencil aria-hidden />
                  </Button>
                  <DeleteButton
                    name={`“${entry.role.en} at ${entry.company}”`}
                    queryKey="experience"
                    onDelete={() => api.deleteExperience(entry._id)}
                  />
                </div>
              </div>
            </li>
          ))}
        </ol>
      )}
    </QueryList>
  );
}
