import { Check, CircleAlert, Trash2, X } from "lucide-react";
import { toast } from "sonner";

import { cn } from "@/lib/utils";

const kinds = {
  success: { icon: Check, chip: "bg-primary/15 text-primary", bar: "bg-primary", ms: 4000 },
  deleted: {
    icon: Trash2,
    chip: "bg-destructive/15 text-destructive",
    bar: "bg-destructive",
    ms: 4000,
  },
  // Longer, because there is something to read and act on.
  error: {
    icon: CircleAlert,
    chip: "bg-destructive/15 text-destructive",
    bar: "bg-destructive",
    ms: 8000,
  },
};

function show(kind: keyof typeof kinds, title: string, detail?: string) {
  const { icon: Icon, chip, bar, ms } = kinds[kind];

  toast.custom(
    (id) => (
      <div className="surface-panel relative flex w-[var(--width)] max-w-[calc(100vw-2rem)] items-start gap-3 overflow-hidden p-4 text-card-foreground">
        <span
          aria-hidden
          className={cn("grid size-9 shrink-0 place-items-center rounded-full", chip)}
        >
          <Icon className="size-4" />
        </span>
        <div className="min-w-0 flex-1 self-center">
          <p className="font-display text-sm font-bold">{title}</p>
          {detail ? (
            <p dir="auto" className="mt-0.5 line-clamp-3 text-xs break-words text-muted-foreground">
              {detail}
            </p>
          ) : null}
        </div>
        <button
          type="button"
          onClick={() => toast.dismiss(id)}
          aria-label="Dismiss notification"
          className="grid size-7 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring"
        >
          <X className="size-4" aria-hidden />
        </button>
        {/* Time left; it holds while the pointer is over the toasts, as their timers do. */}
        <span
          aria-hidden
          style={{ animationDuration: `${ms}ms` }}
          className={cn(
            "absolute inset-x-0 bottom-0 h-0.5 origin-left animate-[countdown_linear_forwards] motion-reduce:hidden [ol:hover_&]:[animation-play-state:paused]",
            bar,
          )}
        />
      </div>
    ),
    { duration: ms },
  );
}

/** Every toast in the dashboard goes through here, so they all look like the site. */
export const notify = {
  success: (title: string, detail?: string) => show("success", title, detail),
  deleted: (title: string, detail?: string) => show("deleted", title, detail),
  error: (title: string, detail?: string) => show("error", title, detail),
};
