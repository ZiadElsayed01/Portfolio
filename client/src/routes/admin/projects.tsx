import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  AdminPageHeader,
  FormActions,
  FormPanel,
  ListField,
  LocalizedField,
  TextField,
} from "@/features/admin/components/admin-ui";
import { api } from "@/lib/api/client";
import type { ApiProject, ProjectInput } from "@/lib/api/types";

export const Route = createFileRoute("/admin/projects")({
  component: AdminProjects,
});

const emptyProject: ProjectInput = {
  slug: "",
  title: "",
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
  order: 0,
};

function AdminProjects() {
  const queryClient = useQueryClient();
  const [form, setForm] = useState<ProjectInput | null>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const projects = useQuery({ queryKey: ["projects"], queryFn: api.getProjects });

  const save = useMutation({
    mutationFn: (data: ProjectInput) =>
      editId ? api.updateProject(editId, data) : api.createProject(data),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["projects"] });
      setForm(null);
      setEditId(null);
      setError("");
    },
    onError: (err) => setError(err instanceof Error ? err.message : "Could not save project."),
  });

  const remove = useMutation({
    mutationFn: (id: string) => api.deleteProject(id),
    onSuccess: () => void queryClient.invalidateQueries({ queryKey: ["projects"] }),
  });

  function startCreate() {
    setForm({ ...emptyProject, order: projects.data?.length ?? 0 });
    setEditId(null);
    setError("");
  }

  function startEdit(project: ApiProject) {
    setForm({
      slug: project.slug,
      title: project.title,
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
      testingCredentials: project.testingCredentials ?? { en: "", ar: "" },
      order: project.order,
    });
    setEditId(project._id);
    setError("");
  }

  return (
    <>
      <AdminPageHeader
        title="Projects"
        description="Add, edit and order the projects shown on your portfolio."
        action={
          <Button onClick={startCreate} className="rounded-full">
            <Plus className="size-4" />
            New project
          </Button>
        }
      />

      {form ? (
        <FormPanel>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              label="Slug"
              value={form.slug}
              onChange={(slug) => setForm({ ...form, slug })}
              hint="Unique key used in the project URL."
            />
            <TextField label="Title" value={form.title} onChange={(title) => setForm({ ...form, title })} />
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
          <ListField
            label="Technologies"
            value={form.technologies}
            onChange={(technologies) => setForm({ ...form, technologies })}
          />

          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="Year" value={form.year} onChange={(year) => setForm({ ...form, year })} />
            <TextField
              label="Order"
              type="number"
              value={String(form.order ?? 0)}
              onChange={(value) => setForm({ ...form, order: Number(value) || 0 })}
            />
          </div>

          <TextField
            label="Banner image URL"
            value={form.banner}
            onChange={(banner) => setForm({ ...form, banner })}
          />
          <ListField
            label="Website images"
            value={form.websiteImages}
            onChange={(websiteImages) => setForm({ ...form, websiteImages })}
            hint="One image URL per line."
          />
          <ListField
            label="Dashboard images"
            value={form.dashboardImages}
            onChange={(dashboardImages) => setForm({ ...form, dashboardImages })}
            hint="One image URL per line."
          />

          <div className="grid gap-4 sm:grid-cols-3">
            <TextField label="Demo URL" value={form.demo} onChange={(demo) => setForm({ ...form, demo })} />
            <TextField
              label="Dashboard URL"
              value={form.dashboard}
              onChange={(dashboard) => setForm({ ...form, dashboard })}
            />
            <TextField label="GitHub URL" value={form.github} onChange={(github) => setForm({ ...form, github })} />
          </div>

          <LocalizedField
            label="Testing credentials"
            value={form.testingCredentials ?? { en: "", ar: "" }}
            onChange={(testingCredentials) => setForm({ ...form, testingCredentials })}
            multiline
          />

          <div className="flex items-center gap-3">
            <Switch
              id="featured"
              checked={form.featured ?? false}
              onCheckedChange={(featured) => setForm({ ...form, featured })}
            />
            <Label htmlFor="featured">Featured on the home page</Label>
          </div>

          {error ? <p className="text-sm text-destructive">{error}</p> : null}
          <FormActions
            onSave={() => save.mutate(form)}
            onCancel={() => {
              setForm(null);
              setEditId(null);
            }}
            saving={save.isPending}
          />
        </FormPanel>
      ) : (
        <div className="space-y-3">
          {projects.isLoading ? (
            <p className="text-sm text-muted-foreground">Loading…</p>
          ) : projects.isError ? (
            <p className="text-sm text-destructive">Could not load projects.</p>
          ) : projects.data && projects.data.length > 0 ? (
            projects.data.map((project) => (
              <div
                key={project._id}
                className="surface-panel flex items-start justify-between gap-4 p-4"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <p className="truncate font-medium">{project.title}</p>
                    {project.featured ? <Badge>Featured</Badge> : null}
                  </div>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {project.slug} · {project.year}
                  </p>
                </div>
                <div className="flex shrink-0 gap-1">
                  <Button variant="ghost" size="icon" onClick={() => startEdit(project)}>
                    <Pencil className="size-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      if (confirm(`Delete "${project.title}"?`)) remove.mutate(project._id);
                    }}
                  >
                    <Trash2 className="size-4 text-destructive" />
                  </Button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">No projects yet.</p>
          )}
        </div>
      )}
    </>
  );
}
