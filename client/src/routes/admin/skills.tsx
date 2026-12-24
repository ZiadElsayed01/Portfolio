import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  AdminPageHeader,
  FormActions,
  FormPanel,
  LocalizedField,
  TextField,
} from "@/features/admin/components/admin-ui";
import { SkillsList } from "@/features/admin/components/skills-list";
import { TagListField } from "@/features/admin/components/form-fields";
import { slugify } from "@/features/admin/slug";
import { notify } from "@/features/admin/notify";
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
  // The form as it was opened, to tell whether anything has changed since.
  const [opened, setOpened] = useState("");

  const skills = useQuery({ queryKey: ["skills"], queryFn: api.getSkills });

  const save = useMutation({
    mutationFn: (data: SkillInput) =>
      editId ? api.updateSkill(editId, data) : api.createSkill(data),
    onSuccess: (_, data) => {
      notify.success(
        editId ? "Skill group updated" : "Skill group added",
        data.title.en || data.title.ar,
      );
      void queryClient.invalidateQueries({ queryKey: ["skills"] });
      setForm(null);
      setEditId(null);
      setError("");
    },
    onError: (err) => {
      const message = err instanceof Error ? err.message : "Could not save skill group.";
      setError(message);
      notify.error("Not saved", message);
    },
  });

  function startCreate() {
    const next: SkillInput = { ...emptySkill, order: skills.data?.length ?? 0 };
    setForm(next);
    setOpened(JSON.stringify(next));
    setEditId(null);
    setError("");
  }

  function startEdit(group: ApiSkillGroup) {
    const next: SkillInput = {
      id: group.id,
      title: group.title,
      items: group.items,
      order: group.order,
    };
    setForm(next);
    setOpened(JSON.stringify(next));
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
        title={form ? (editId ? "Edit group" : "New group") : "Skills"}
        description="Group the skills shown on your portfolio."
        action={
          form ? null : (
            <Button onClick={startCreate} className="rounded-full">
              <Plus className="size-4" />
              New group
            </Button>
          )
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
            dirty={JSON.stringify(form) !== opened}
          />
        </FormPanel>
      ) : (
        <SkillsList query={skills} onEdit={startEdit} />
      )}
    </>
  );
}
