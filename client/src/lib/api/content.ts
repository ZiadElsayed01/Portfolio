import type { ExperienceItem } from "@/features/experience/data";
import type { Project } from "@/features/projects/data";
import type { SkillGroup } from "@/features/skills/data";
import { experiences as staticExperience } from "@/features/experience/data";
import { projects as staticProjects } from "@/features/projects/data";
import { skillGroups as staticSkills } from "@/features/skills/data";

import { defaultSettings, withDefaults, type SiteSettings } from "@/lib/site/settings";

import { api, ApiError, imageSrc, isApiConfigured } from "./client";
import type { ApiExperience, ApiProject, ApiSkillGroup } from "./types";

// Static images live in the frontend bundle (Vite hashed asset URLs), so the
// API only stores text content. When a project has no image URLs we fall back
// to the bundled assets for the same slug, keeping the gallery intact.
function toProject(p: ApiProject): Project {
  const fallback = staticProjects.find((item) => item.slug === p.slug);
  const project: Project = {
    slug: p.slug,
    title: p.title,
    year: p.year,
    description: p.description,
    longDescription: p.longDescription,
    technologies: p.technologies?.length ? p.technologies : (fallback?.technologies ?? []),
    banner: imageSrc(p.banner) || fallback?.banner || "",
    dashboardImages: p.dashboardImages?.length
      ? p.dashboardImages.map(imageSrc)
      : (fallback?.dashboardImages ?? []),
    websiteImages: p.websiteImages?.length
      ? p.websiteImages.map(imageSrc)
      : (fallback?.websiteImages ?? []),
    demo: p.demo,
    dashboard: p.dashboard,
    github: p.github,
    featured: p.featured,
    privateDashboard: p.privateDashboard ?? fallback?.privateDashboard ?? false,
    order: p.order,
  };
  if (p.updatedAt) project.updatedAt = p.updatedAt;
  const titleAr = p.titleAr || fallback?.titleAr;
  if (titleAr) {
    project.titleAr = titleAr;
  }
  const category = p.category || fallback?.category;
  if (category) {
    project.category = category;
  }
  if (p.testingCredentials && (p.testingCredentials.en || p.testingCredentials.ar)) {
    project.testingCredentials = p.testingCredentials;
  }
  return project;
}

function toSkill(g: ApiSkillGroup): SkillGroup {
  return { id: g.id, title: g.title, items: g.items ?? [] };
}

function toExperience(e: ApiExperience): ExperienceItem {
  const fallback = staticExperience.find((item) => item.id === e.id);
  const item: ExperienceItem = {
    id: e.id,
    role: e.role,
    company: e.company,
    type: e.type,
    period: e.period,
    bullets: e.bullets ?? [],
    featured: e.featured ?? true,
  };
  const logo = (e.logo ? imageSrc(e.logo) : "") || fallback?.logo;
  if (logo) item.logo = logo;
  return item;
}

/** Stops a slow or sleeping API from holding up the whole page. */
function withTimeout<T>(request: Promise<T>, ms = 8000): Promise<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error("The API took too long to answer.")), ms);
  });
  return Promise.race([request, timeout]).finally(() => clearTimeout(timer));
}

export async function loadSettings(): Promise<SiteSettings> {
  if (!isApiConfigured) return defaultSettings;
  try {
    const settings = withDefaults(await withTimeout(api.getSettings()));
    return {
      ...settings,
      heroImage: imageSrc(settings.heroImage),
      aboutImage: imageSrc(settings.aboutImage),
    };
  } catch {
    return defaultSettings;
  }
}

export async function loadProjects(): Promise<Project[]> {
  if (!isApiConfigured) return staticProjects;
  try {
    return (await withTimeout(api.getProjects()))
      .slice()
      .sort((a, b) => (a.order ?? Number.MAX_SAFE_INTEGER) - (b.order ?? Number.MAX_SAFE_INTEGER))
      .map(toProject);
  } catch {
    return staticProjects;
  }
}

export async function loadProject(slug: string): Promise<Project | undefined> {
  const fallback = staticProjects.find((project) => project.slug === slug);
  if (!isApiConfigured) return fallback;
  try {
    return toProject(await withTimeout(api.getProject(slug)));
  } catch (error) {
    // The API answered that there is no such project, so do not show the bundled copy.
    if (error instanceof ApiError && error.status === 404) return undefined;
    return fallback;
  }
}

export async function loadSkills(): Promise<SkillGroup[]> {
  if (!isApiConfigured) return staticSkills;
  try {
    const groups = await withTimeout(api.getSkills());
    return groups.length ? groups.map(toSkill) : staticSkills;
  } catch {
    return staticSkills;
  }
}

export async function loadExperience(): Promise<ExperienceItem[]> {
  const visibleStatic = staticExperience.filter((item) => item.featured !== false);
  if (!isApiConfigured) return visibleStatic;
  try {
    const items = await withTimeout(api.getExperience());
    return items.length
      ? items.map(toExperience).filter((item) => item.featured !== false)
      : visibleStatic;
  } catch {
    return visibleStatic;
  }
}
