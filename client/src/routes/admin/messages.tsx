import { createFileRoute } from "@tanstack/react-router";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Mail, MailOpen, Reply } from "lucide-react";
import { useState } from "react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EmptyState, panelClass, QueryList } from "@/features/admin/components/admin-states";
import { AdminPageHeader } from "@/features/admin/components/admin-ui";
import { DeleteButton } from "@/features/admin/components/delete-button";
import { detectTextDir, formatDate, parseMessageContent } from "@/features/admin/format";
import { notify } from "@/features/admin/notify";
import { api } from "@/lib/api/client";
import type { ApiMessage } from "@/lib/api/types";

export const Route = createFileRoute("/admin/messages")({
  component: AdminMessages,
});

function AdminMessages() {
  const queryClient = useQueryClient();
  const messages = useQuery({ queryKey: ["messages"], queryFn: api.getMessages });
  const [unreadOnly, setUnreadOnly] = useState(false);
  const unread = messages.data?.filter((message) => !message.read).length ?? 0;

  const toggleRead = useMutation({
    mutationFn: (message: ApiMessage) => api.updateMessage(message._id, { read: !message.read }),
    onSuccess: (_, message) => {
      notify.success(message.read ? "Marked as unread" : "Marked as read", message.name);
      return queryClient.invalidateQueries({ queryKey: ["messages"] });
    },
    onError: (error) => notify.error("Could not update the message", error.message),
  });

  return (
    <>
      <AdminPageHeader title="Messages" description="Enquiries sent from your contact form." />

      <div className="mb-4 flex gap-2" role="group" aria-label="Filter messages">
        {[false, true].map((value) => (
          <Button
            key={String(value)}
            variant={unreadOnly === value ? "default" : "outline"}
            size="sm"
            className="h-9 rounded-full px-4"
            aria-pressed={unreadOnly === value}
            onClick={() => setUnreadOnly(value)}
          >
            {value ? `Unread (${unread})` : "All"}
          </Button>
        ))}
      </div>

      <QueryList
        query={messages}
        what="messages"
        empty={{ title: "No messages yet", hint: "Messages from your contact form land here." }}
      >
        {(all) => {
          const shown = unreadOnly ? all.filter((message) => !message.read) : all;
          if (shown.length === 0) {
            return <EmptyState title="All caught up" hint="You have no unread messages." />;
          }
          return (
            <ul className={`${panelClass} divide-y divide-border/40`}>
              {shown.map((message) => {
                const { topic, body, dir } = parseMessageContent(message.message);
                const paragraphs = body.split(/\r?\n/);

                return (
                  <li key={message._id} className={message.read ? "p-4" : "bg-primary/5 p-4"}>
                    <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className={`text-sm ${message.read ? "font-medium" : "font-bold"}`}>
                          {message.read ? null : (
                            <>
                              <span
                                aria-hidden
                                className="me-2 inline-block size-2 rounded-full bg-primary"
                              />
                              <span className="sr-only">Unread: </span>
                            </>
                          )}
                          {message.name}
                        </h2>
                        {topic ? (
                          <Badge
                            variant="secondary"
                            dir={detectTextDir(topic)}
                            className="rounded-full text-[11px] font-medium"
                          >
                            {topic}
                          </Badge>
                        ) : null}
                      </div>
                      <time dateTime={message.createdAt} className="text-xs text-muted-foreground">
                        {formatDate(message.createdAt)}
                      </time>
                    </div>
                    <p className="mt-0.5 text-xs break-all text-muted-foreground">
                      {message.email}
                    </p>
                    <div
                      dir={dir}
                      className={`mt-3 space-y-1 text-sm leading-relaxed wrap-break-word ${
                        dir === "rtl" ? "text-right" : "text-left"
                      }`}
                    >
                      {paragraphs.map((line, index) =>
                        line.trim() === "" ? (
                          <div key={index} className="h-2" aria-hidden />
                        ) : (
                          <p key={index} dir={detectTextDir(line)}>
                            {line}
                          </p>
                        ),
                      )}
                    </div>
                    <div className="mt-3 flex items-center gap-1">
                      <Button asChild variant="outline" size="sm" className="h-9">
                        <a href={`mailto:${message.email}`}>
                          <Reply aria-hidden />
                          Reply
                        </a>
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="h-9"
                        onClick={() => toggleRead.mutate(message)}
                        disabled={toggleRead.isPending}
                      >
                        {message.read ? <Mail aria-hidden /> : <MailOpen aria-hidden />}
                        {message.read ? "Mark unread" : "Mark read"}
                      </Button>
                      <div className="ms-auto">
                        <DeleteButton
                          name={`message from ${message.name}`}
                          queryKey="messages"
                          onDelete={() => api.deleteMessage(message._id)}
                        />
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          );
        }}
      </QueryList>
    </>
  );
}
