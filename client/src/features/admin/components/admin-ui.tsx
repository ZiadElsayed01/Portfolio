import type { ReactNode } from "react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function AdminPageHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="font-display text-2xl font-bold">{title}</h1>
        {description ? <p className="mt-1 text-sm text-muted-foreground">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}

export function TextField({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  hint,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
  hint?: string;
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
      {hint ? <p className="text-xs text-muted-foreground">{hint}</p> : null}
    </div>
  );
}

export function LocalizedField({
  label,
  value,
  onChange,
  multiline = false,
  rows = 3,
}: {
  label: string;
  value: { en: string; ar: string };
  onChange: (value: { en: string; ar: string }) => void;
  multiline?: boolean;
  rows?: number;
}) {
  const Control = multiline ? Textarea : Input;
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <div className="grid gap-2 sm:grid-cols-2">
        <div className="space-y-1">
          <Control
            value={value.en}
            placeholder="English"
            rows={multiline ? rows : undefined}
            onChange={(event) => onChange({ ...value, en: event.target.value })}
          />
          <span className="text-[11px] text-muted-foreground">English</span>
        </div>
        <div className="space-y-1">
          <Control
            value={value.ar}
            placeholder="العربية"
            dir="rtl"
            rows={multiline ? rows : undefined}
            onChange={(event) => onChange({ ...value, ar: event.target.value })}
          />
          <span className="text-[11px] text-muted-foreground">العربية</span>
        </div>
      </div>
    </div>
  );
}

export function ListField({
  label,
  value,
  onChange,
  hint,
  rows = 4,
}: {
  label: string;
  value: string[];
  onChange: (value: string[]) => void;
  hint?: string;
  rows?: number;
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <Textarea
        rows={rows}
        value={value.join("\n")}
        placeholder="One item per line"
        onChange={(event) =>
          onChange(
            event.target.value
              .split("\n")
              .map((item) => item.trim())
              .filter(Boolean),
          )
        }
      />
      <p className="text-xs text-muted-foreground">{hint ?? "One item per line."}</p>
    </div>
  );
}

export function FormActions({
  onSave,
  onCancel,
  saving,
  saveLabel = "Save",
}: {
  onSave: () => void;
  onCancel: () => void;
  saving?: boolean;
  saveLabel?: string;
}) {
  return (
    <div className="flex items-center gap-2 pt-2">
      <button
        type="button"
        onClick={onSave}
        disabled={saving}
        className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
      >
        {saving ? "Saving…" : saveLabel}
      </button>
      <button
        type="button"
        onClick={onCancel}
        disabled={saving}
        className="inline-flex items-center justify-center rounded-full border border-input px-5 py-2.5 text-sm font-medium transition-colors hover:bg-accent disabled:opacity-60"
      >
        Cancel
      </button>
    </div>
  );
}

export function FormPanel({ children }: { children: ReactNode }) {
  return <div className="surface-panel space-y-4 p-6">{children}</div>;
}
