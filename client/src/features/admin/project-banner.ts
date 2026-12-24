import { projects as bundledProjects } from "@/features/projects/data";
import { imageSrc } from "@/lib/api/client";
import type { ApiProject } from "@/lib/api/types";

/** The banner the public site shows: the saved one, else the bundled image for the slug. */
export function projectBanner(project: ApiProject): string | undefined {
  return (
    imageSrc(project.banner) || bundledProjects.find((item) => item.slug === project.slug)?.banner
  );
}
