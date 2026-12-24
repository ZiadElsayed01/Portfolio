import { ImageOff } from "lucide-react";

import { projects as bundledProjects } from "@/features/projects/data";
import { imageSrc } from "@/lib/api/client";
import type { ApiProject } from "@/lib/api/types";

/** The banner the public site shows: the saved one, else the bundled image for the slug. */
export function ProjectThumb({ project }: { project: ApiProject }) {
  const src =
    imageSrc(project.banner) || bundledProjects.find((item) => item.slug === project.slug)?.banner;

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
