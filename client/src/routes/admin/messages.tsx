import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Mail, MailOpen, Trash2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { AdminPageHeader } from "@/features/admin/components/admin-ui";
import { api } from "@/lib/api/client";
import type { ApiMessage } from "@/lib/api/types";

export const Route = createFileRoute("/admin/messages")({
  component: AdminMessages,
});

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function AdminMessages() {
  const queryClient = useQueryClient();
  const messages = useQuery({ queryKey: ["messages"], queryFn: api.getMessages });

  const toggleRead = useMutation({
    mutationFn: (message: ApiMessage) =>
      api.updateMessage(message.id, { read: !message.read }),
    onSuccess: () => void queryClient.invalidateQueries({ queryKey: ["messages"] }),
  });

  const remove = useMutation({
    mutationFn: (id: string) => api.deleteMessage(id),
    onSuccess: () => void queryClient.invalidateQueries({ queryKey: ["messages"] }),
  });

  return (
    <>
      <AdminPageHeader title="Messages" description="Enquiries sent from your contact form." />

      <div className="space-y-3">
        {messages.isLoading ? (
          <p className="text-sm text-muted-foreground">Loading…</p>
        ) : messages.isError ? (
          <p className="text-sm text-destructive">Could not load messages.</p>
        ) : messages.data && messages.data.length > 0 ? (
          messages.data.map((message) => (
            <div
              key={message._id}
              className={
                "surface-panel p-4 " + (message.read ? "" : "border-primary/40 bg-primary/5")
              }
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <p className="flex items-center gap-2 font-medium">
                    {message.read ? (
                      <MailOpen className="size-4 text-muted-foreground" />
                    ) : (
                      <Mail className="size-4 text-primary" />
                    )}
                    {message.name}
                  </p>
                  <a
                    href={`mailto:${message.email}`}
                    className="mt-0.5 block text-xs text-primary hover:underline"
                  >
                    {message.email}
                  </a>
                </div>
                <div className="flex items-center gap-1">
                  <span className="me-2 text-xs text-muted-foreground">
                    {formatDate(message.createdAt)}
                  </span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => toggleRead.mutate(message)}
                  >
                    {message.read ? "Mark unread" : "Mark read"}
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => {
                      if (confirm("Delete this message?")) remove.mutate(message._id);
                    }}
                  >
                    <Trash2 className="size-4 text-destructive" />
                  </Button>
                </div>
              </div>
              <p className="mt-3 text-sm whitespace-pre-wrap text-muted-foreground">
                {message.message}
              </p>
            </div>
          ))
        ) : (
          <p className="text-sm text-muted-foreground">No messages yet.</p>
        )}
      </div>
    </>
  );
}
