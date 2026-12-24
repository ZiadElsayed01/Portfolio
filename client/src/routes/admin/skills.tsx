import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  AdminPageHeader,
  FormActions,
  FormPanel,
  LocalizedField,
  TextField,
} from "@/features/admin/components/admin-ui";
import { TagListField } from "@/features/admin/components/form-fields";
import { slugify } from "@/features/admin/slug";
import { api } from "@/lib/api/client";
import type { ApiSkillGroup, SkillInput } from "@/lib/api/types";

export const Route = createFileRoute("/admin/skills")({
  component: AdminSkills,
});

const emptySkill: SkillInput = {
  id: "",
  title: { en: "", ar: "" },
  items: [],
  order: 0,
};

function AdminSkills() {
  const queryClient = useQueryClient();
  const [form, setForm] = useState<SkillInput | null>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const skills = useQuery({ queryKey: ["skills"], queryFn: api.getSkills });

  const save = useMutation({
    mutationFn: (data: SkillInput) =>
      editId ? api.updateSkill(editId, data) : api.createSkill(data),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["skills"] });
      setForm(null);
      setEditId(null);
      setError("");
    },
    onError: (err) => setError(err instanceof Error ? err.message : "Could not save skill group."),
  });

  const remove = useMutation({
    mutationFn: (id: string) => api.deleteSkill(id),
    onSuccess: () => void queryClient.invalidateQueries({ queryKey: ["skills"] }),
  });

  function startCreate() {
    setForm({ ...emptySkill, order: skills.data?.length ?? 0 });
    setEditId(null);
    setError("");
  }

  function startEdit(group: ApiSkillGroup) {
    setForm({
      id: group.id,
      title: group.title,
      items: group.items,
      order: group.order,
    });
    setEditId(group._id);
    setError("");
  }

  function submit() {
    if (!form) return;
    if (!(form.title.en || form.title.ar).trim()) return setError("Add a title.");
    if (!form.items.length) return setError("Add at least one item.");
    setError("");
    save.mutate({ ...form, id: form.id.trim() || slugify(form.title.en) || "skills" });
  }

  return (
    <>
      <AdminPageHeader
        title="Skills"
        description="Group the skills shown on your portfolio."
        action={
          <Button onClick={startCreate} className="rounded-full">
            <Plus className="size-4" />
            New group
          </Button>
        }
      />

      {form ? (
        <FormPanel key={editId ?? "new"}>
          <TextField
            label="ID"
            value={form.id}
            onChange={(id) => setForm({ ...form, id })}
            hint="Unique key, e.g. frontend. Leave empty to use the English title."
          />
          <LocalizedField
            label="Title"
            value={form.title}
            onChange={(title) => setForm({ ...form, title })}
          />
          <TagListField
            label="Items"
            value={form.items}
            onChange={(items) => setForm({ ...form, items })}
          />
          <TextField
            label="Order"
            type="number"
            value={String(form.order ?? 0)}
            onChange={(value) => setForm({ ...form, order: Number(value) || 0 })}
          />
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
          />
        </FormPanel>
      ) : (
        <div className="space-y-3">
          {skills.isLoading ? (
            <p className="text-sm text-muted-foreground">Loading…</p>
          ) : skills.isError ? (
            <p className="text-sm text-destructive">Could not load skill groups.</p>
          ) : skills.data && skills.data.length > 0 ? (
            skills.data.map((group) => (
              <div
                key={group._id}
                className="surface-panel flex items-start justify-between gap-4 p-4"
              >
                <div className="min-w-0">
                  <p className="font-medium">{group.title.en || group.id}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{group.title.ar}</p>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {group.items.length} items
                  </p>
                </div>
                <div className="flex shrink-0 gap-1">
                  <Button variant="ghost" size="icon" onClick={() => startEdit(group)}>
                    <Pencil className="size-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      if (confirm(`Delete "${group.title.en || group.id}"?`)) {
                        remove.mutate(group._id);
                      }
                    }}
                  >
                    <Trash2 className="size-4 text-destructive" />
                  </Button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">No skill groups yet.</p>
          )}
        </div>
      )}
    </>
  );
}
