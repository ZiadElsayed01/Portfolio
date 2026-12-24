import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  AdminPageHeader,
  FormActions,
  FormPanel,
  ListField,
  LocalizedField,
  TextField,
} from "@/features/admin/components/admin-ui";
import { SkillsList } from "@/features/admin/components/skills-list";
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
        <FormPanel>
          <TextField label="ID" value={form.id} onChange={(id) => setForm({ ...form, id })} hint="Unique key, e.g. frontend" />
          <LocalizedField
            label="Title"
            value={form.title}
            onChange={(title) => setForm({ ...form, title })}
          />
          <ListField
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
        <SkillsList query={skills} onEdit={startEdit} />
      )}
    </>
  );
}
