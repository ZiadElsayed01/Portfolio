import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { ConfirmDialog } from "@/features/admin/components/confirm-dialog";
import { notify } from "@/features/admin/notify";

export function DeleteButton({
  name,
  queryKey,
  onDelete,
}: {
  /** What is being deleted, e.g. `project "Fresh Cart"`. */
  name: string;
  queryKey: string;
  onDelete: () => Promise<unknown>;
}) {
  const queryClient = useQueryClient();
  const remove = useMutation({
    mutationFn: () => onDelete(),
    onSuccess: () => {
      notify.deleted("Deleted", name);
      return queryClient.invalidateQueries({ queryKey: [queryKey] });
    },
    onError: (error) => notify.error(`Could not delete ${name}`, error.message),
  });

  return (
    <ConfirmDialog
      title={`Delete ${name}?`}
      description="This cannot be undone."
      confirmLabel="Delete"
      cancelLabel="Keep it"
      onConfirm={() => remove.mutateAsync()}
      trigger={
        <Button
          variant="ghost"
          size="icon"
          className="size-10 text-destructive hover:text-destructive"
          aria-label={`Delete ${name}`}
          title="Delete"
          disabled={remove.isPending}
        >
          <Trash2 aria-hidden />
        </Button>
      }
    />
  );
}
