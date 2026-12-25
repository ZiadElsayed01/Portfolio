import type { SiteSettings } from "@/lib/site/settings";
import type {
  ApiExperience,
  ApiMessage,
  ApiProject,
  ApiSkillGroup,
  ExperienceInput,
  MessageInput,
  ProjectInput,
  SkillInput,
} from "./types";

const RAW_URL = (import.meta.env["VITE_API_URL"] as string | undefined) ?? "";
export const API_URL = RAW_URL.replace(/\/+$/, "");
export const isApiConfigured = API_URL.length > 0;

export const TOKEN_KEY = "ziad_admin_token";

export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  return window.localStorage.getItem(TOKEN_KEY);
}

export function setToken(token: string | null): void {
  if (typeof window === "undefined") return;
  if (token) window.localStorage.setItem(TOKEN_KEY, token);
  else window.localStorage.removeItem(TOKEN_KEY);
}

/** Uploaded pictures are saved as API paths, so they need the API address in front. */
export function imageSrc(url: string): string {
  return url.startsWith("/api/images/") ? `${API_URL}${url}` : url;
}

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

type RequestOptions = {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  auth?: boolean;
  signal?: AbortSignal;
};

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = "GET", body, auth = false, signal } = options;
  const headers: Record<string, string> = {};

  // A picture is sent as it is; everything else goes as JSON.
  const isFile = body instanceof Blob;
  if (body !== undefined) headers["Content-Type"] = isFile ? body.type : "application/json";
  if (auth) {
    const token = getToken();
    if (token) headers["Authorization"] = `Bearer ${token}`;
  }

  const init: RequestInit = { method, headers };
  if (body !== undefined) init.body = isFile ? body : JSON.stringify(body);
  if (signal) init.signal = signal;

  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, init);
  } catch {
    throw new ApiError("Network error — could not reach the API.", 0);
  }

  const contentType = response.headers.get("content-type") ?? "";
  const payload = contentType.includes("application/json") ? await response.json() : null;

  if (!response.ok) {
    const message =
      payload && typeof payload === "object" && "error" in payload
        ? String((payload as { error: unknown }).error)
        : `Request failed (${response.status})`;
    throw new ApiError(message, response.status);
  }

  return payload as T;
}

export const api = {
  // ---- Auth ----
  login: (email: string, password: string) =>
    request<{ token: string; user: { email: string } }>("/api/auth/login", {
      method: "POST",
      body: { email, password },
    }),
  me: () => request<{ user: { email: string } }>("/api/auth/me", { auth: true }),

  // ---- Public reads ----
  getProjects: () => request<ApiProject[]>("/api/projects"),
  getProject: (slug: string) => request<ApiProject>(`/api/projects/${encodeURIComponent(slug)}`),
  getSkills: () => request<ApiSkillGroup[]>("/api/skills"),
  getExperience: () => request<ApiExperience[]>("/api/experience"),
  createMessage: (data: MessageInput) =>
    request<ApiMessage>("/api/messages", { method: "POST", body: data }),

  // ---- Site content ----
  getSettings: () => request<Partial<SiteSettings>>("/api/settings"),
  saveSettings: (data: SiteSettings) =>
    request<SiteSettings>("/api/settings", { method: "PUT", body: data, auth: true }),

  // ---- Images (admin) ----
  uploadImage: (file: Blob) =>
    request<{ url: string }>("/api/images", { method: "POST", body: file, auth: true }),

  // ---- Projects (admin) ----
  createProject: (data: ProjectInput) =>
    request<ApiProject>("/api/projects", { method: "POST", body: data, auth: true }),
  updateProject: (id: string, data: Partial<ProjectInput>) =>
    request<ApiProject>(`/api/projects/${id}`, { method: "PUT", body: data, auth: true }),
  reorderProjects: (ids: string[]) =>
    request<ApiProject[]>("/api/projects/reorder", { method: "PATCH", body: { ids }, auth: true }),
  deleteProject: (id: string) =>
    request<{ success: boolean }>(`/api/projects/${id}`, { method: "DELETE", auth: true }),

  // ---- Skills (admin) ----
  createSkill: (data: SkillInput) =>
    request<ApiSkillGroup>("/api/skills", { method: "POST", body: data, auth: true }),
  updateSkill: (id: string, data: Partial<SkillInput>) =>
    request<ApiSkillGroup>(`/api/skills/${id}`, { method: "PUT", body: data, auth: true }),
  deleteSkill: (id: string) =>
    request<{ success: boolean }>(`/api/skills/${id}`, { method: "DELETE", auth: true }),

  // ---- Experience (admin) ----
  createExperience: (data: ExperienceInput) =>
    request<ApiExperience>("/api/experience", { method: "POST", body: data, auth: true }),
  updateExperience: (id: string, data: Partial<ExperienceInput>) =>
    request<ApiExperience>(`/api/experience/${id}`, { method: "PUT", body: data, auth: true }),
  deleteExperience: (id: string) =>
    request<{ success: boolean }>(`/api/experience/${id}`, { method: "DELETE", auth: true }),

  // ---- Messages (admin) ----
  getMessages: () => request<ApiMessage[]>("/api/messages", { auth: true }),
  updateMessage: (id: string, data: { read: boolean }) =>
    request<ApiMessage>(`/api/messages/${id}`, { method: "PATCH", body: data, auth: true }),
  deleteMessage: (id: string) =>
    request<{ success: boolean }>(`/api/messages/${id}`, { method: "DELETE", auth: true }),
};
