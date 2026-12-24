import { ImageOff } from "lucide-react";

import { projectBanner } from "@/features/admin/project-banner";
import type { ApiProject } from "@/lib/api/types";

export function ProjectThumb({ project }: { project: ApiProject }) {
  const src = projectBanner(project);

  return src ? (
    <img
      src={src}
      alt=""
      loading="lazy"
      decoding="async"
      width={80}
      height={52}
      className="h-13 w-20 shrink-0 rounded-md bg-muted object-cover object-top"
    />
  ) : (
    <span className="grid h-13 w-20 shrink-0 place-items-center rounded-md bg-muted text-muted-foreground">
      <ImageOff className="size-4" aria-hidden />
    </span>
  );
}
