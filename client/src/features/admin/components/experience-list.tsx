import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Eye, EyeOff, Pencil } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { panelClass, QueryList } from "@/features/admin/components/admin-states";
import { DeleteButton } from "@/features/admin/components/delete-button";
import { notify } from "@/features/admin/notify";
import { experiences as builtInExperiences } from "@/features/experience/data";
import { api, imageSrc } from "@/lib/api/client";
import type { ApiExperience } from "@/lib/api/types";

export function ExperienceList({
  query,
  onEdit,
}: {
  query: { data: ApiExperience[] | undefined; isPending: boolean; refetch: () => unknown };
  onEdit: (entry: ApiExperience) => void;
}) {
  const queryClient = useQueryClient();

  const toggleFeatured = useMutation({
    mutationFn: ({ entry, featured }: { entry: ApiExperience; featured: boolean }) =>
      api.updateExperience(entry._id, { featured }),
    onSuccess: (updated) => {
      queryClient.setQueryData<ApiExperience[]>(["experience"], (current) =>
        current?.map((item) => (item._id === updated._id ? updated : item)),
      );
      notify.success(
        updated.featured === false ? "Hidden from website" : "Visible on website",
        updated.company,
      );
    },
    onError: (err) => {
      notify.error(
        "Could not update visibility",
        err instanceof Error ? err.message : "Try again.",
      );
    },
  });

  return (
    <QueryList
      query={query}
      what="experience"
      empty={{ title: "No experience entries yet", hint: "Use New entry to add your first role." }}
    >
      {(entries) => (
        // A timeline, because the entries are a history in the order the site shows them.
        <ol className="ms-2 space-y-3 border-s border-border/60">
          {entries.map((entry) => {
            const visible = entry.featured !== false;
            const builtInLogo = builtInExperiences.find((item) => item.id === entry.id)?.logo;
            const logo = (entry.logo ? imageSrc(entry.logo) : "") || builtInLogo;
            return (
              <li key={entry._id} className="relative ps-5">
                <span
                  aria-hidden
                  className={`absolute top-6 -inset-s-1.25 size-2.5 rounded-full ${visible ? "bg-primary" : "bg-muted-foreground/40"}`}
                />
                <div
                  className={`${panelClass} flex items-start justify-between gap-3 p-4 transition-opacity ${visible ? "" : "opacity-65"}`}
                >
                  <div className="flex min-w-0 items-center gap-4">
                    {logo ? (
                      <div className="size-24 shrink-0 overflow-hidden rounded-xl border border-border/60 bg-muted">
                        <img
                          src={logo}
                          alt={entry.company}
                          loading="lazy"
                          decoding="async"
                          width={96}
                          height={96}
                          className="size-full object-cover"
                        />
                      </div>
                    ) : (
                      <div
                        aria-hidden
                        className="grid size-24 shrink-0 place-items-center rounded-xl border border-border/60 bg-primary/10 text-2xl font-bold text-primary"
                      >
                        {entry.company.slice(0, 1).toUpperCase()}
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-sm font-semibold">{entry.role.en || entry.id}</h2>
                        <Badge
                          variant={visible ? "default" : "secondary"}
                          className="gap-1 text-[11px]"
                        >
                          {visible ? (
                            <>
                              <Eye className="size-3" aria-hidden />
                              Visible
                            </>
                          ) : (
                            <>
                              <EyeOff className="size-3" aria-hidden />
                              Hidden
                            </>
                          )}
                        </Badge>
                      </div>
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
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <Switch
                      checked={visible}
                      disabled={toggleFeatured.isPending}
                      onCheckedChange={(checked) =>
                        toggleFeatured.mutate({ entry, featured: checked })
                      }
                      aria-label={`Show ${entry.company} on website`}
                      title={visible ? "Visible on website — click to hide" : "Hidden — click to show on website"}
                    />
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
            );
          })}
        </ol>
      )}
    </QueryList>
  );
}
