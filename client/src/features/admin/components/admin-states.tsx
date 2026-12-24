import { CircleAlert, Loader2 } from "lucide-react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export function AdminLoading({ label }: { label: string }) {
  return (
    <div
      role="status"
      className="flex min-h-dvh items-center justify-center gap-2 bg-background text-sm text-muted-foreground"
    >
      <Loader2 className="size-4 motion-safe:animate-spin" aria-hidden />
      {label}
    </div>
  );
}

export function ListSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div role="status" aria-label="Loading" className="space-y-3">
      {Array.from({ length: rows }, (_, index) => (
        <Skeleton key={index} className="h-20 w-full rounded-xl" />
      ))}
    </div>
  );
}

export function EmptyState({ title, hint }: { title: string; hint: string }) {
  return (
    <div className="rounded-xl border border-dashed border-border/60 px-6 py-12 text-center">
      <p className="font-medium">{title}</p>
      <p className="mt-1 text-sm text-muted-foreground">{hint}</p>
    </div>
  );
}

export function ErrorState({ what, onRetry }: { what: string; onRetry: () => void }) {
  return (
    <div
      role="alert"
      className="flex flex-wrap items-center gap-3 rounded-xl border border-destructive/40 bg-destructive/5 p-4 text-sm"
    >
      <CircleAlert className="size-4 text-destructive" aria-hidden />
      <span className="flex-1">Could not load {what}. Check your connection and try again.</span>
      <Button variant="outline" size="sm" onClick={onRetry}>
        Try again
      </Button>
    </div>
  );
}

/** Loading, error and empty states for an admin list, in one place. */
export function QueryList<T>({
  query,
  what,
  empty,
  children,
}: {
  query: {
    data: T[] | undefined;
    isPending: boolean;
    refetch: () => unknown;
  };
  what: string;
  empty: { title: string; hint: string };
  children: (items: T[]) => ReactNode;
}) {
  if (query.data) {
    return query.data.length > 0 ? children(query.data) : <EmptyState {...empty} />;
  }
  if (query.isPending) return <ListSkeleton />;
  return <ErrorState what={what} onRetry={() => void query.refetch()} />;
}

export const panelClass = "rounded-xl border border-border/50 bg-card";
