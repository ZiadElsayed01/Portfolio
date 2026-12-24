import { Loader2, Trash2, type LucideIcon } from "lucide-react";
import { useState, type ReactElement, type ReactNode } from "react";

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";

/** The dashboard's one "are you sure", for anything that takes something away. */
export function ConfirmDialog({
  trigger,
  open,
  onOpenChange,
  title,
  description,
  confirmLabel,
  cancelLabel,
  icon: Icon = Trash2,
  onConfirm,
  onCloseAutoFocus,
}: {
  /** The button that opens it. Leave out when `open` is set from outside. */
  trigger?: ReactElement;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  title: string;
  description: ReactNode;
  confirmLabel: string;
  cancelLabel: string;
  icon?: LucideIcon;
  /** A returned promise keeps the dialog up until it settles, and open if it fails. */
  onConfirm: () => unknown;
  onCloseAutoFocus?: (event: Event) => void;
}) {
  const [ownOpen, setOwnOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  function setOpen(next: boolean) {
    setOwnOpen(next);
    onOpenChange?.(next);
  }

  async function confirm() {
    setBusy(true);
    try {
      await onConfirm();
      setOpen(false);
    } catch {
      // Whoever failed says why; the dialog stays so it can be tried again.
    } finally {
      setBusy(false);
    }
  }

  return (
    <AlertDialog open={open ?? ownOpen} onOpenChange={(next) => !busy && setOpen(next)}>
      {trigger ? <AlertDialogTrigger asChild>{trigger}</AlertDialogTrigger> : null}
      <AlertDialogContent
        dir="ltr"
        lang="en"
        {...(onCloseAutoFocus ? { onCloseAutoFocus } : {})}
        className="w-[calc(100%-2rem)] max-w-sm gap-0 rounded-2xl border-border/50 bg-card p-6 text-center sm:rounded-2xl"
      >
        <span
          aria-hidden
          className="mx-auto grid size-14 place-items-center rounded-full bg-destructive/15 text-destructive ring-8 ring-destructive/5"
        >
          <Icon className="size-6" />
        </span>
        <AlertDialogTitle className="mt-5 font-display text-lg font-bold break-words">
          {title}
        </AlertDialogTitle>
        <AlertDialogDescription className="mt-2">{description}</AlertDialogDescription>
        <div className="mt-6 grid grid-cols-2 gap-2">
          <AlertDialogCancel disabled={busy} className="mt-0 h-11 rounded-full sm:mt-0">
            {cancelLabel}
          </AlertDialogCancel>
          {/* Not AlertDialogAction: that closes at once, before the work is done. */}
          <Button
            type="button"
            variant="destructive"
            disabled={busy}
            onClick={() => void confirm()}
            className="h-11 rounded-full"
          >
            {busy ? <Loader2 className="motion-safe:animate-spin" aria-hidden /> : null}
            {confirmLabel}
          </Button>
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
