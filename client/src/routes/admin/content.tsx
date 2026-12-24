import { createFileRoute } from "@tanstack/react-router";
import { useIsMutating, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState, type ReactNode } from "react";

import aboutAsset from "@/assets/about.webp";
import heroAsset from "@/assets/hero.webp";
import { ErrorState, ListSkeleton } from "@/features/admin/components/admin-states";
import {
  AdminPageHeader,
  FormActions,
  FormPanel,
  LocalizedField,
  TextField,
} from "@/features/admin/components/admin-ui";
import { ImageField } from "@/features/admin/components/image-fields";
import { notify } from "@/features/admin/notify";
import { api } from "@/lib/api/client";
import { UPLOAD_KEY } from "@/lib/image-upload";
import { withDefaults, type SiteSettings } from "@/lib/site/settings";

export const Route = createFileRoute("/admin/content")({
  component: AdminContent,
});

/** What the server would refuse, said before anything is sent. */
function findProblems(form: SiteSettings): string[] {
  const problems: string[] = [];
  if (!(form.name.en || form.name.ar).trim()) problems.push("Add your name.");
  if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) problems.push("Add a valid email.");
  if (!/^\+?[\d\s()-]*$/.test(form.phone.trim())) {
    problems.push("The phone number can only hold digits, spaces and + ( ) -.");
  }
  for (const [value, label] of [
    [form.github, "GitHub link"],
    [form.linkedin, "LinkedIn link"],
  ] as const) {
    if (value.trim() && !/^https?:\/\/\S+$/i.test(value.trim())) {
      problems.push(`The ${label} must start with https://`);
    }
  }
  return problems;
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section
      aria-label={title}
      className="space-y-5 border-t border-border/50 pt-5 first:border-0 first:pt-0"
    >
      <h2 className="text-base font-semibold">{title}</h2>
      {children}
    </section>
  );
}

function AdminContent() {
  const queryClient = useQueryClient();
  const query = useQuery({ queryKey: ["settings"], queryFn: api.getSettings });
  const uploading = useIsMutating({ mutationKey: UPLOAD_KEY }) > 0;
  const [draft, setDraft] = useState<SiteSettings | null>(null);
  const [error, setError] = useState("");

  const save = useMutation({
    mutationFn: api.saveSettings,
    onSuccess: (saved) => {
      queryClient.setQueryData(["settings"], saved);
      setDraft(null);
      notify.success("Site content saved", "Reload the site to see it.");
    },
    onError: (err) => {
      const message = err instanceof Error ? err.message : "Could not save.";
      setError(message);
      notify.error("Not saved", message);
    },
  });

  const header = (
    <AdminPageHeader
      title="Site content"
      description="The texts and pictures on your home, about and contact pages."
    />
  );

  // No form until the saved content is here: saving over it would lose it.
  if (!query.data) {
    return (
      <>
        {header}
        {query.isPending ? (
          <ListSkeleton />
        ) : (
          <ErrorState what="the site content" onRetry={() => void query.refetch()} />
        )}
      </>
    );
  }

  const saved = withDefaults(query.data);
  const form = draft ?? saved;

  function update(patch: Partial<SiteSettings>) {
    setDraft((current) => ({ ...(current ?? saved), ...patch }));
  }

  function submit() {
    const problems = findProblems(form);
    if (uploading) problems.push("Wait for the pictures to finish uploading.");
    setError(problems.join(" "));
    if (!problems.length) save.mutate(form);
  }

  return (
    <>
      {header}
      <FormPanel>
        <Section title="Home page top">
          <LocalizedField
            label="Greeting"
            value={form.greeting}
            onChange={(greeting) => update({ greeting })}
          />
          <LocalizedField label="Name" value={form.name} onChange={(name) => update({ name })} />
          <LocalizedField
            label="Job title"
            value={form.role}
            onChange={(role) => update({ role })}
          />
          <LocalizedField
            label="Introduction"
            value={form.tagline}
            onChange={(tagline) => update({ tagline })}
            multiline
          />
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              label="Core stack"
              value={form.stack}
              onChange={(stack) => update({ stack })}
            />
            <TextField
              label="Years of experience"
              value={form.years}
              onChange={(years) => update({ years })}
              hint="The number of projects is counted for you."
            />
          </div>
          <ImageField
            label="Home picture"
            value={form.heroImage}
            builtIn={heroAsset}
            copyable={false}
            onChange={(heroImage) => update({ heroImage })}
          />
        </Section>

        <Section title="About">
          <LocalizedField
            label="Subtitle"
            value={form.aboutSubtitle}
            onChange={(aboutSubtitle) => update({ aboutSubtitle })}
          />
          <LocalizedField
            label="First paragraph"
            value={form.bio1}
            onChange={(bio1) => update({ bio1 })}
            multiline
            rows={4}
          />
          <LocalizedField
            label="Second paragraph"
            value={form.bio2}
            onChange={(bio2) => update({ bio2 })}
            multiline
            rows={4}
          />
          <LocalizedField
            label="Degree"
            value={form.degree}
            onChange={(degree) => update({ degree })}
          />
          <LocalizedField
            label="University"
            value={form.school}
            onChange={(school) => update({ school })}
          />
          <LocalizedField
            label="Study period"
            value={form.studyPeriod}
            onChange={(studyPeriod) => update({ studyPeriod })}
          />
          <LocalizedField label="Grade" value={form.gpa} onChange={(gpa) => update({ gpa })} />
          <ImageField
            label="About picture"
            value={form.aboutImage}
            builtIn={aboutAsset}
            copyable={false}
            onChange={(aboutImage) => update({ aboutImage })}
          />
        </Section>

        <Section title="Contact details">
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField
              label="Email"
              type="email"
              value={form.email}
              onChange={(email) => update({ email })}
            />
            <TextField
              label="Phone"
              type="tel"
              value={form.phone}
              onChange={(phone) => update({ phone })}
              hint="With the country code. It opens a WhatsApp chat."
            />
            <TextField
              label="GitHub link"
              value={form.github}
              onChange={(github) => update({ github })}
            />
            <TextField
              label="LinkedIn link"
              value={form.linkedin}
              onChange={(linkedin) => update({ linkedin })}
            />
          </div>
          <LocalizedField
            label="Location"
            value={form.location}
            onChange={(location) => update({ location })}
          />
        </Section>

        <p className="text-xs text-muted-foreground">
          An empty field is left off the site. An empty picture shows the one built into the site.
        </p>
        {error ? (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : null}
        <FormActions
          onSave={submit}
          onCancel={() => {
            setDraft(null);
            setError("");
          }}
          saving={save.isPending}
          dirty={draft !== null && JSON.stringify(draft) !== JSON.stringify(saved)}
        />
      </FormPanel>
    </>
  );
}
