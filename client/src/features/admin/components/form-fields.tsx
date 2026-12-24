import { useId, useState } from "react";

import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

function toItems(text: string) {
  return text
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

/**
 * A list typed one item per line. The raw text is kept while typing, so spaces
 * and new lines are not removed before the next character arrives.
 */
export function TagListField({
  label,
  value,
  onChange,
  hint = "One item per line.",
  rows = 4,
}: {
  label: string;
  value: string[];
  onChange: (value: string[]) => void;
  hint?: string;
  rows?: number;
}) {
  const id = useId();
  const [text, setText] = useState(() => value.join("\n"));
  // Show the typed text unless the list was changed from outside.
  const shown = toItems(text).join("\n") === value.join("\n") ? text : value.join("\n");

  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      <Textarea
        id={id}
        rows={rows}
        value={shown}
        aria-describedby={`${id}-hint`}
        onChange={(event) => {
          setText(event.target.value);
          onChange(toItems(event.target.value));
        }}
      />
      <p id={`${id}-hint`} className="text-xs text-muted-foreground">
        {hint}
      </p>
    </div>
  );
}
