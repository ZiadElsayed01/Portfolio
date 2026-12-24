import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Pencil, Plus, Trash2, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  AdminPageHeader,
  FormActions,
  FormPanel,
  LocalizedField,
  TextField,
} from "@/features/admin/components/admin-ui";
import { slugify } from "@/features/admin/slug";
import { api } from "@/lib/api/client";
import type { ApiExperience, ExperienceInput } from "@/lib/api/types";

export const Route = createFileRoute("/admin/experience")({
  component: AdminExperience,
});

const emptyExperience: ExperienceInput = {
  id: "",
  role: { en: "", ar: "" },
  company: "",
  type: { en: "", ar: "" },
  period: { en: "", ar: "" },
  bullets: [],
  order: 0,
};

function AdminExperience() {
  const queryClient = useQueryClient();
  const [form, setForm] = useState<ExperienceInput | null>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [error, setError] = useState("");

  const experience = useQuery({ queryKey: ["experience"], queryFn: api.getExperience });

  const save = useMutation({
    mutationFn: (data: ExperienceInput) =>
      editId ? api.updateExperience(editId, data) : api.createExperience(data),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["experience"] });
      setForm(null);
      setEditId(null);
      setError("");
    },
    onError: (err) =>
      setError(err instanceof Error ? err.message : "Could not save experience entry."),
  });

  const remove = useMutation({
    mutationFn: (id: string) => api.deleteExperience(id),
    onSuccess: () => void queryClient.invalidateQueries({ queryKey: ["experience"] }),
  });

  function startCreate() {
    setForm({ ...emptyExperience, order: experience.data?.length ?? 0, bullets: [{ en: "", ar: "" }] });
    setEditId(null);
    setError("");
  }

  function startEdit(item: ApiExperience) {
    setForm({
      id: item.id,
      role: item.role,
      company: item.company,
      type: item.type,
      period: item.period,
      bullets: item.bullets.length ? item.bullets : [{ en: "", ar: "" }],
      order: item.order,
    });
    setEditId(item._id);
    setError("");
  }

  function updateBullet(index: number, value: { en: string; ar: string }) {
    if (!form) return;
    const bullets = form.bullets.map((bullet, i) => (i === index ? value : bullet));
    setForm({ ...form, bullets });
  }

  function submit() {
    if (!form) return;
    if (!(form.role.en || form.role.ar).trim()) return setError("Add a role.");
    if (!form.company.trim()) return setError("Add a company.");
    setError("");
    save.mutate({
      ...form,
      id: form.id.trim() || slugify(form.company) || "experience",
      bullets: form.bullets.filter((b) => b.en || b.ar),
    });
  }

  function addBullet() {
    if (!form) return;
    setForm({ ...form, bullets: [...form.bullets, { en: "", ar: "" }] });
  }

  function removeBullet(index: number) {
    if (!form) return;
    setForm({ ...form, bullets: form.bullets.filter((_, i) => i !== index) });
  }

  return (
    <>
      <AdminPageHeader
        title="Experience"
        description="Your work history and roles."
        action={
          <Button onClick={startCreate} className="rounded-full">
            <Plus className="size-4" />
            New entry
          </Button>
        }
      />

      {form ? (
        <FormPanel>
          <TextField
            label="ID"
            value={form.id}
            onChange={(id) => setForm({ ...form, id })}
            hint="Unique key, e.g. elevatetech. Leave empty to use the company name."
          />
          <LocalizedField
            label="Role"
            value={form.role}
            onChange={(role) => setForm({ ...form, role })}
          />
          <TextField
            label="Company"
            value={form.company}
            onChange={(company) => setForm({ ...form, company })}
          />
          <LocalizedField
            label="Type"
            value={form.type}
            onChange={(type) => setForm({ ...form, type })}
          />
          <LocalizedField
            label="Period"
            value={form.period}
            onChange={(period) => setForm({ ...form, period })}
          />

          <div className="space-y-2">
            <Label>Highlights</Label>
            {form.bullets.map((bullet, index) => (
              <div key={index} className="flex items-start gap-2">
                <div className="grid flex-1 gap-2 sm:grid-cols-2">
                  <Input
                    value={bullet.en}
                    placeholder="English"
                    aria-label={`Highlight ${index + 1} in English`}
                    onChange={(event) => updateBullet(index, { ...bullet, en: event.target.value })}
                  />
                  <Input
                    value={bullet.ar}
                    placeholder="العربية"
                    aria-label={`Highlight ${index + 1} in Arabic`}
                    dir="rtl"
                    onChange={(event) => updateBullet(index, { ...bullet, ar: event.target.value })}
                  />
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Remove highlight ${index + 1}`}
                  onClick={() => removeBullet(index)}
                >
                  <X className="size-4" />
                </Button>
              </div>
            ))}
            <Button variant="outline" size="sm" onClick={addBullet}>
              <Plus className="size-4" />
              Add highlight
            </Button>
          </div>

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
          {experience.isLoading ? (
            <p className="text-sm text-muted-foreground">Loading…</p>
          ) : experience.isError ? (
            <p className="text-sm text-destructive">Could not load experience.</p>
          ) : experience.data && experience.data.length > 0 ? (
            experience.data.map((item) => (
              <div
                key={item._id}
                className="surface-panel flex items-start justify-between gap-4 p-4"
              >
                <div className="min-w-0">
                  <p className="font-medium">
                    {item.role.en} · {item.company}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{item.period.en}</p>
                </div>
                <div className="flex shrink-0 gap-1">
                  <Button variant="ghost" size="icon" onClick={() => startEdit(item)}>
                    <Pencil className="size-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      if (confirm(`Delete "${item.role.en}"?`)) {
                        remove.mutate(item._id);
                      }
                    }}
                  >
                    <Trash2 className="size-4 text-destructive" />
                  </Button>
                </div>
              </div>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">No experience entries yet.</p>
          )}
        </div>
      )}
    </>
  );
}
