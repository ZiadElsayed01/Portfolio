import { Loader2 } from "lucide-react";
import { useEffect, useId } from "react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { panelClass } from "@/features/admin/components/admin-states";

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
  const id = useId();
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        aria-describedby={hint ? `${id}-hint` : undefined}
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
      />
      {hint ? (
        <p id={`${id}-hint`} className="text-xs text-muted-foreground">
          {hint}
        </p>
      ) : null}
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
  const id = useId();
  return (
    <fieldset className="space-y-2">
      <legend className="mb-2 text-sm font-medium">{label}</legend>
      <div className="grid gap-3 sm:grid-cols-2">
        <div className="space-y-1">
          <Control
            id={`${id}-en`}
            value={value.en}
            rows={multiline ? rows : undefined}
            onChange={(event) => onChange({ ...value, en: event.target.value })}
          />
          <label htmlFor={`${id}-en`} className="block text-xs text-muted-foreground">
            English
          </label>
        </div>
        <div className="space-y-1">
          <Control
            id={`${id}-ar`}
            value={value.ar}
            dir="rtl"
            lang="ar"
            rows={multiline ? rows : undefined}
            onChange={(event) => onChange({ ...value, ar: event.target.value })}
          />
          <label htmlFor={`${id}-ar`} className="block text-xs text-muted-foreground">
            العربية
          </label>
        </div>
      </div>
    </fieldset>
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
  const id = useId();
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Textarea
        id={id}
        aria-describedby={`${id}-hint`}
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
      <p id={`${id}-hint`} className="text-xs text-muted-foreground">
        {hint ?? "One item per line."}
      </p>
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
    <div className="sticky bottom-0 -mx-4 -mb-4 flex items-center gap-2 rounded-b-xl border-t border-border/50 bg-card px-4 py-3 sm:-mx-6 sm:-mb-6 sm:px-6">
      <Button type="button" onClick={onSave} disabled={saving} className="rounded-full px-5">
        {saving ? <Loader2 className="motion-safe:animate-spin" aria-hidden /> : null}
        {saving ? "Saving…" : saveLabel}
      </Button>
      <Button
        type="button"
        variant="outline"
        onClick={onCancel}
        disabled={saving}
        className="rounded-full px-5"
      >
        Cancel
      </Button>
    </div>
  );
}

export function FormPanel({ children }: { children: ReactNode }) {
  // The form replaces a list the user may have scrolled down, so start at the top.
  useEffect(() => {
    // Braces matter: newer browsers return a promise here, which is not a cleanup function.
    window.scrollTo({ top: 0 });
  }, []);
  return <div className={`${panelClass} space-y-5 p-4 sm:p-6`}>{children}</div>;
}
