import { createFileRoute } from "@tanstack/react-router";
import { useIsMutating, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Plus, X } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  AdminPageHeader,
  FormActions,
  FormPanel,
  LocalizedField,
  TextField,
} from "@/features/admin/components/admin-ui";
import { ConfirmDialog } from "@/features/admin/components/confirm-dialog";
import { ExperienceList } from "@/features/admin/components/experience-list";
import { ImageField } from "@/features/admin/components/image-fields";
import { slugify } from "@/features/admin/slug";
import { notify } from "@/features/admin/notify";
import { experiences as builtInExperiences } from "@/features/experience/data";
import { api } from "@/lib/api/client";
import { UPLOAD_KEY } from "@/lib/image-upload";
import type { ApiExperience, ExperienceInput } from "@/lib/api/types";

export const Route = createFileRoute("/admin/experience")({
  component: AdminExperience,
});

const emptyExperience: ExperienceInput = {
  id: "",
  role: { en: "", ar: "" },
  company: "",
  logo: "",
  type: { en: "", ar: "" },
  period: { en: "", ar: "" },
  bullets: [],
  featured: true,
  order: 0,
};

function AdminExperience() {
  const queryClient = useQueryClient();
  const [form, setForm] = useState<ExperienceInput | null>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [error, setError] = useState("");
  // The form as it was opened, to tell whether anything has changed since.
  const [opened, setOpened] = useState("");

  const experience = useQuery({ queryKey: ["experience"], queryFn: api.getExperience });
  const uploading = useIsMutating({ mutationKey: UPLOAD_KEY }) > 0;
  const builtIn = builtInExperiences.find((item) => item.id === form?.id);

  const save = useMutation({
    mutationFn: (data: ExperienceInput) =>
      editId ? api.updateExperience(editId, data) : api.createExperience(data),
    onSuccess: (_, data) => {
      notify.success(
        editId ? "Experience updated" : "Experience added",
        `${data.role.en || data.role.ar} · ${data.company}`,
      );
      void queryClient.invalidateQueries({ queryKey: ["experience"] });
      setForm(null);
      setEditId(null);
      setError("");
    },
    onError: (err) => {
      const message = err instanceof Error ? err.message : "Could not save experience entry.";
      setError(message);
      notify.error("Not saved", message);
    },
  });

  function startCreate() {
    const next: ExperienceInput = {
      ...emptyExperience,
      order: experience.data?.length ?? 0,
      bullets: [{ en: "", ar: "" }],
    };
    setForm(next);
    setOpened(JSON.stringify(next));
    setEditId(null);
    setError("");
  }

  function startEdit(item: ApiExperience) {
    const next: ExperienceInput = {
      id: item.id,
      role: item.role,
      company: item.company,
      logo: item.logo ?? "",
      type: item.type,
      period: item.period,
      bullets: item.bullets.length ? item.bullets : [{ en: "", ar: "" }],
      featured: item.featured ?? true,
      order: item.order,
    };
    setForm(next);
    setOpened(JSON.stringify(next));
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
    if (uploading) return setError("Wait for the company logo to finish uploading.");
    setError("");
    save.mutate({
      ...form,
      id: form.id.trim() || slugify(form.company) || "experience",
      logo: (form.logo ?? "").trim(),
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
        title={form ? (editId ? "Edit entry" : "New entry") : "Experience"}
        description="Your work history and roles."
        action={
          form ? null : (
            <Button onClick={startCreate} className="rounded-full">
              <Plus className="size-4" />
              New entry
            </Button>
          )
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
          <ImageField
            label="Company logo"
            value={form.logo ?? ""}
            builtIn={builtIn?.logo}
            onChange={(logo) => setForm((current) => current && { ...current, logo })}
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
                {bullet.en || bullet.ar ? (
                  <ConfirmDialog
                    title={`Remove highlight ${index + 1}?`}
                    description="The change takes effect when you save."
                    confirmLabel="Remove"
                    cancelLabel="Keep it"
                    onConfirm={() => removeBullet(index)}
                    trigger={
                      <Button
                        variant="ghost"
                        size="icon"
                        aria-label={`Remove highlight ${index + 1}`}
                      >
                        <X className="size-4" />
                      </Button>
                    }
                  />
                ) : (
                  // An empty line holds nothing to lose.
                  <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`Remove highlight ${index + 1}`}
                    onClick={() => removeBullet(index)}
                  >
                    <X className="size-4" />
                  </Button>
                )}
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
          <div className="flex items-center gap-3">
            <Switch
              id="experience-featured"
              checked={form.featured ?? true}
              onCheckedChange={(featured) => setForm({ ...form, featured })}
            />
            <Label htmlFor="experience-featured">
              Show on website (Home &amp; Experience pages)
            </Label>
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
      ) : (
        <ExperienceList query={experience} onEdit={startEdit} />
      )}
    </>
  );
}
