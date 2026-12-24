import { Pencil } from "lucide-react";

import { Button } from "@/components/ui/button";
import { panelClass, QueryList } from "@/features/admin/components/admin-states";
import { DeleteButton } from "@/features/admin/components/delete-button";
import { api } from "@/lib/api/client";
import type { ApiSkillGroup } from "@/lib/api/types";

export function SkillsList({
  query,
  onEdit,
}: {
  query: { data: ApiSkillGroup[] | undefined; isPending: boolean; refetch: () => unknown };
  onEdit: (group: ApiSkillGroup) => void;
}) {
  return (
    <QueryList
      query={query}
      what="skill groups"
      empty={{ title: "No skill groups yet", hint: "Use New group to add your first one." }}
    >
      {(groups) => (
        <ul className="grid auto-rows-fr gap-3 lg:grid-cols-2">
          {groups.map((group) => {
            const title = group.title.en || group.id;
            return (
              <li key={group._id} className={`${panelClass} p-4`}>
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h2 className="text-sm font-semibold">{title}</h2>
                    <p lang="ar" className="text-xs text-muted-foreground">
                      {group.title.ar}
                    </p>
                  </div>
                  <div className="flex shrink-0">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="size-10"
                      onClick={() => onEdit(group)}
                      aria-label={`Edit ${title}`}
                      title="Edit"
                    >
                      <Pencil aria-hidden />
                    </Button>
                    <DeleteButton
                      name={`skill group “${title}”`}
                      queryKey="skills"
                      onDelete={() => api.deleteSkill(group._id)}
                    />
                  </div>
                </div>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="rounded-md bg-muted px-2 py-1 text-xs">
                      {item}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      )}
    </QueryList>
  );
}
