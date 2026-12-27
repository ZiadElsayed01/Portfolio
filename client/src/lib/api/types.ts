import type { Localized } from "@/lib/i18n/dictionaries";

export const PROJECT_CATEGORIES = ["team", "freelance", "personal"] as const;
export type ProjectCategory = (typeof PROJECT_CATEGORIES)[number];

// Shapes returned by the Node/Express + MongoDB backend (server/).
export type ApiProject = {
  _id: string;
  id: string;
  slug: string;
  title: string;
  titleAr?: string;
  category?: ProjectCategory | "";
  year: string;
  description: Localized;
  longDescription: Localized;
  technologies: string[];
  banner: string;
  dashboardImages: string[];
  websiteImages: string[];
  demo: string;
  dashboard: string;
  github: string;
  featured: boolean;
  privateDashboard?: boolean;
  testingCredentials?: Localized;
  order: number;
  createdAt?: string;
  updatedAt?: string;
};

export type ApiSkillGroup = {
  _id: string;
  id: string;
  title: Localized;
  items: string[];
  order: number;
};

export type ApiExperience = {
  _id: string;
  id: string;
  role: Localized;
  company: string;
  logo?: string;
  type: Localized;
  period: Localized;
  bullets: Localized[];
  featured?: boolean;
  order: number;
};

export type ApiMessage = {
  _id: string;
  id: string;
  name: string;
  email: string;
  message: string;
  read: boolean;
  createdAt: string;
  updatedAt: string;
};

export type ProjectInput = Omit<ApiProject, "_id" | "id" | "createdAt" | "updatedAt">;
export type SkillInput = Omit<ApiSkillGroup, "_id" | "order"> & { order?: number };
export type ExperienceInput = Omit<ApiExperience, "_id" | "order"> & { order?: number };
export type MessageInput = { name: string; email: string; message: string };
