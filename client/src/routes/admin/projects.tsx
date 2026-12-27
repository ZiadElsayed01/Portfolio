import { createFileRoute } from "@tanstack/react-router";
import { useIsMutating, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowUpDown, Plus } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  AdminPageHeader,
  FormActions,
  FormPanel,
  LocalizedField,
  TextField,
} from "@/features/admin/components/admin-ui";
import { ProjectsList } from "@/features/admin/components/projects-list";
import { ProjectsReorder } from "@/features/admin/components/projects-reorder";
import { TagListField } from "@/features/admin/components/form-fields";
import { ImageField, ImageListField } from "@/features/admin/components/image-fields";
import { slugify } from "@/features/admin/slug";
import { projects as builtInProjects } from "@/features/projects/data";
import { notify } from "@/features/admin/notify";
import { api } from "@/lib/api/client";
import { UPLOAD_KEY } from "@/lib/image-upload";
import {
  type ApiProject,
  type ProjectCategory,
  type ProjectInput,
} from "@/lib/api/types";

const CATEGORY_OPTIONS: { value: ProjectCategory | ""; label: string }[] = [
  { value: "", label: "None" },
  { value: "team", label: "Team Contribution" },
  { value: "freelance", label: "Freelance" },
  { value: "personal", label: "Personal" },
];

export const Route = createFileRoute("/admin/projects")({
  component: AdminProjects,
});

const emptyProject: ProjectInput = {
  slug: "",
  title: "",
  titleAr: "",
  category: "",
  year: "",
  description: { en: "", ar: "" },
  longDescription: { en: "", ar: "" },
  technologies: [],
  banner: "",
  dashboardImages: [],
  websiteImages: [],
  demo: "",
  dashboard: "",
  github: "",
  featured: false,
  privateDashboard: false,
  order: 0,
};

const LINKS = [
  ["demo", "Demo URL"],
  ["dashboard", "Dashboard URL"],
  ["github", "GitHub URL"],
] as const;

/** What would leave the project broken on the site, or be refused when saving. */
function findProblems(form: ProjectInput, hasBuiltInBanner: boolean): string[] {
  const problems: string[] = [];
  if (!form.title.trim()) problems.push("Add a title.");
  if (!/^[^\s/?#]+$/.test(form.slug.trim())) {
    problems.push("Add a slug without spaces, such as my-project.");
  }
  if (!form.banner && !hasBuiltInBanner) problems.push("Add a banner image.");
  for (const [key, label] of LINKS) {
    if (form[key] && !/^https?:\/\/\S+$/i.test(form[key].trim())) {
      problems.push(`${label} must start with https://`);
    }
  }
  return problems;
}

function AdminProjects() {
  const queryClient = useQueryClient();
  const [form, setForm] = useState<ProjectInput | null>(null);
  const [reordering, setReordering] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [error, setError] = useState("");
  // The form as it was opened, to tell whether anything has changed since.
  const [opened, setOpened] = useState("");

  const projects = useQuery({ queryKey: ["projects"], queryFn: api.getProjects });
  const uploading = useIsMutating({ mutationKey: UPLOAD_KEY }) > 0;
  // The pictures the site falls back to while a project has none of its own.
  const builtIn = builtInProjects.find((project) => project.slug === form?.slug);

  const reorder = useMutation({
    mutationFn: (ids: string[]) => api.reorderProjects(ids),
    onSuccess: (updated) => {
      queryClient.setQueryData(["projects"], updated);
      notify.success("Project order saved", "Home and Projects pages now follow this priority.");
      setReordering(false);
      setError("");
    },
    onError: (err) => {
      const message = err instanceof Error ? err.message : "Could not save project order.";
      setError(message);
      notify.error("Order not saved", message);
    },
  });

  const save = useMutation({
    mutationFn: (data: ProjectInput) =>
      editId ? api.updateProject(editId, data) : api.createProject(data),
    onSuccess: (_, data) => {
      notify.success(editId ? "Project updated" : "Project added", data.title);
      void queryClient.invalidateQueries({ queryKey: ["projects"] });
      setForm(null);
      setEditId(null);
      setError("");
    },
    onError: (err) => {
      const message = err instanceof Error ? err.message : "Could not save project.";
      setError(message);
      notify.error("Not saved", message);
    },
  });

  function startCreate() {
    const next: ProjectInput = { ...emptyProject, order: projects.data?.length ?? 0 };
    setForm(next);
    setOpened(JSON.stringify(next));
    setEditId(null);
    setError("");
  }

  function startEdit(project: ApiProject) {
    const next: ProjectInput = {
      slug: project.slug,
      title: project.title,
      titleAr: project.titleAr ?? "",
      category: project.category ?? "",
      year: project.year,
      description: project.description,
      longDescription: project.longDescription,
      technologies: project.technologies,
      banner: project.banner,
      dashboardImages: project.dashboardImages,
      websiteImages: project.websiteImages,
      demo: project.demo,
      dashboard: project.dashboard,
      github: project.github,
      featured: project.featured,
      privateDashboard: project.privateDashboard ?? false,
      testingCredentials: project.testingCredentials ?? { en: "", ar: "" },
      order: project.order,
    };
    setForm(next);
    setOpened(JSON.stringify(next));
    setEditId(project._id);
    setError("");
  }

  function setImages(
    key: "websiteImages" | "dashboardImages",
    update: (current: string[]) => string[],
  ) {
    setForm((current) => current && { ...current, [key]: update(current[key]) });
  }

  function submit() {
    if (!form) return;
    const problems = findProblems(form, Boolean(builtIn?.banner));
    if (uploading) problems.push("Wait for the pictures to finish uploading.");
    setError(problems.join(" "));
    if (problems.length) return;
    save.mutate({
      ...form,
      slug: form.slug.trim(),
      demo: form.demo.trim(),
      dashboard: form.dashboard.trim(),
      github: form.github.trim(),
    });
  }

  return (
    <>
      <AdminPageHeader
        title={
          form
            ? editId
              ? "Edit project"
              : "New project"
            : reordering
              ? "Reorder projects"
              : "Projects"
        }
        description="Add, edit and order the projects shown on your portfolio."
        action={
          form || reordering ? null : (
            <div className="flex flex-wrap items-center gap-2">
              {projects.data && projects.data.length > 1 ? (
                <Button
                  variant="outline"
                  onClick={() => {
                    setError("");
                    setReordering(true);
                  }}
                  className="rounded-full"
                >
                  <ArrowUpDown className="size-4" />
                  Reorder
                </Button>
              ) : null}
              <Button onClick={startCreate} className="rounded-full">
                <Plus className="size-4" />
                New project
              </Button>
            </div>
          )
        }
      />

      {form ? (
        // A new panel per project, so nothing typed or uploading carries over.
        <FormPanel key={editId ?? "new"}>
          <div className="grid gap-4 sm:grid-cols-3">
            <TextField
              label="Title (English)"
              value={form.title}
              onChange={(title) => {
                // On a new project the slug follows the title until it is edited by hand.
                const follows = !editId && form.slug === slugify(form.title);
                setForm({ ...form, title, slug: follows ? slugify(title) : form.slug });
              }}
            />
            <TextField
              label="Title (Arabic, optional)"
              value={form.titleAr ?? ""}
              onChange={(titleAr) => setForm({ ...form, titleAr })}
              hint="Leave empty to use the English title in Arabic too."
            />
            <TextField
              label="Slug"
              value={form.slug}
              onChange={(slug) => setForm({ ...form, slug })}
              hint="Unique key used in the project URL."
            />
          </div>

          <LocalizedField
            label="Short description"
            value={form.description}
            onChange={(description) => setForm({ ...form, description })}
            multiline
          />
          <LocalizedField
            label="Long description"
            value={form.longDescription}
            onChange={(longDescription) => setForm({ ...form, longDescription })}
            multiline
            rows={4}
          />
          <TagListField
            label="Technologies"
            value={form.technologies}
            onChange={(technologies) => setForm({ ...form, technologies })}
          />

          <div className="space-y-2">
            <Label>Category</Label>
            <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Project category">
              {CATEGORY_OPTIONS.map((option) => {
                const active = (form.category ?? "") === option.value;
                return (
                  <button
                    key={option.value || "none"}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setForm({ ...form, category: option.value })}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border bg-muted/40 text-muted-foreground hover:border-primary/50 hover:text-foreground"
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              label="Year"
              value={form.year}
              onChange={(year) => setForm({ ...form, year })}
            />
            <TextField
              label="Priority order"
              type="number"
              value={String(form.order ?? 0)}
              onChange={(value) => setForm({ ...form, order: Number(value) || 0 })}
              hint="Lower numbers appear first on Home and Projects (or use Reorder)."
            />
          </div>

          <ImageField
            label="Banner image"
            value={form.banner}
            builtIn={builtIn?.banner}
            onChange={(banner) => setForm((current) => current && { ...current, banner })}
          />
          <ImageListField
            label="Website images"
            value={form.websiteImages}
            builtIn={builtIn?.websiteImages}
            onChange={(update) => setImages("websiteImages", update)}
          />
          <ImageListField
            label="Dashboard images"
            value={form.dashboardImages}
            builtIn={builtIn?.dashboardImages}
            onChange={(update) => setImages("dashboardImages", update)}
          />

          <div className="grid gap-4 sm:grid-cols-3">
            <TextField
              label="Demo URL"
              value={form.demo}
              onChange={(demo) => setForm({ ...form, demo })}
            />
            <TextField
              label="Dashboard URL"
              value={form.dashboard}
              onChange={(dashboard) => setForm({ ...form, dashboard })}
            />
            <TextField
              label="GitHub URL"
              value={form.github}
              onChange={(github) => setForm({ ...form, github })}
            />
          </div>

          <LocalizedField
            label="Testing credentials"
            value={form.testingCredentials ?? { en: "", ar: "" }}
            onChange={(testingCredentials) => setForm({ ...form, testingCredentials })}
            multiline
          />

          <div className="flex flex-wrap items-center gap-6">
            <div className="flex items-center gap-3">
              <Switch
                id="featured"
                checked={form.featured ?? false}
                onCheckedChange={(featured) => setForm({ ...form, featured })}
              />
              <Label htmlFor="featured">Featured on the home page</Label>
            </div>
            <div className="flex items-center gap-3">
              <Switch
                id="privateDashboard"
                checked={form.privateDashboard ?? false}
                onCheckedChange={(privateDashboard) => setForm({ ...form, privateDashboard })}
              />
              <Label htmlFor="privateDashboard">Private dashboard (hide screenshots notice)</Label>
            </div>
          </div>

          {error ? (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          ) : null}
          <FormActions
            onSave={submit}
            onCancel={() => {
              setForm(null);
              setEditId(null);
            }}
            saving={save.isPending}
            dirty={JSON.stringify(form) !== opened}
          />
        </FormPanel>
      ) : reordering && projects.data ? (
        <ProjectsReorder
          key={projects.data.map((project) => project._id).join(",")}
          projects={projects.data}
          saving={reorder.isPending}
          error={error}
          onSave={(ids) => reorder.mutate(ids)}
          onCancel={() => {
            setReordering(false);
            setError("");
          }}
        />
      ) : (
        <ProjectsList query={projects} onEdit={startEdit} />
      )}
    </>
  );
}
