import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { panelClass, QueryList } from "@/features/admin/components/admin-states";
import { AdminPageHeader } from "@/features/admin/components/admin-ui";
import { OverviewProjects } from "@/features/admin/components/overview-projects";
import { detectTextDir, formatDate, parseMessageContent } from "@/features/admin/format";
import { api } from "@/lib/api/client";

export const Route = createFileRoute("/admin/")({
  component: AdminOverview,
});

function SectionHeading({
  title,
  to,
  link,
}: {
  title: string;
  to: "/admin/messages" | "/admin/projects";
  link: string;
}) {
  return (
    <div className="mb-3 flex items-center justify-between gap-3">
      <h2 className="text-base font-semibold">{title}</h2>
      <Link
        to={to}
        className="flex items-center gap-1 rounded-md py-1 text-sm text-muted-foreground hover:text-foreground"
      >
        {link}
        <ArrowRight className="size-4" aria-hidden />
      </Link>
    </div>
  );
}

function AdminOverview() {
  const projects = useQuery({ queryKey: ["projects"], queryFn: api.getProjects });
  const skills = useQuery({ queryKey: ["skills"], queryFn: api.getSkills });
  const experience = useQuery({ queryKey: ["experience"], queryFn: api.getExperience });
  const messages = useQuery({ queryKey: ["messages"], queryFn: api.getMessages });

  const unread = messages.data?.filter((message) => !message.read).length;
  const featured = projects.data?.filter((project) => project.featured).length;
  const visibleExperience = experience.data?.filter((item) => item.featured !== false).length;
  const skillCount = skills.data?.reduce((total, group) => total + group.items.length, 0);

  const totals = [
    {
      to: "/admin/projects" as const,
      label: "Projects",
      value: projects.data?.length,
      note: featured === undefined ? "" : `${featured} featured`,
    },
    {
      to: "/admin/skills" as const,
      label: "Skill groups",
      value: skills.data?.length,
      note: skillCount === undefined ? "" : `${skillCount} skills`,
    },
    {
      to: "/admin/experience" as const,
      label: "Experience",
      value: experience.data?.length,
      note: visibleExperience === undefined ? "" : `${visibleExperience} visible`,
    },
    {
      to: "/admin/messages" as const,
      label: "Messages",
      value: messages.data?.length,
      note: unread === undefined ? "" : `${unread} unread`,
    },
  ];

  return (
    <>
      <AdminPageHeader
        title="Overview"
        description="What your portfolio shows right now, and who has written to you."
      />

      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {totals.map((total) => (
          <li key={total.to} className={`${panelClass} overflow-hidden`}>
            <Link to={total.to} className="block h-full p-4 transition-colors hover:bg-accent">
              <span className="block text-sm text-muted-foreground">{total.label}</span>
              <span className="mt-1 block font-display text-3xl font-bold tabular-nums">
                {total.value ?? "–"}
              </span>
              <span className="block text-xs text-muted-foreground">{total.note || "\u00a0"}</span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-8 grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
        <section className="min-w-0">
          <SectionHeading title="Projects on your site" to="/admin/projects" link="Manage" />
          <OverviewProjects query={projects} />
        </section>

        <section className="min-w-0">
          <SectionHeading title="Latest messages" to="/admin/messages" link="Open inbox" />
          <QueryList
            query={messages}
            what="messages"
            empty={{ title: "No messages yet", hint: "Messages from your contact form land here." }}
          >
            {(all) => (
              <ul className={`${panelClass} divide-y divide-border/40`}>
                {all.slice(0, 4).map((message) => {
                  const { topic, body, dir } = parseMessageContent(message.message);
                  return (
                    <li key={message._id}>
                      <Link to="/admin/messages" className="block p-3 hover:bg-accent">
                        <span className="flex items-center justify-between gap-3">
                          <span className="flex min-w-0 items-center gap-2">
                            <span
                              className={`truncate text-sm ${message.read ? "font-medium" : "font-bold"}`}
                            >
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
                            </span>
                            {topic ? (
                              <Badge
                                variant="secondary"
                                dir={detectTextDir(topic)}
                                className="shrink-0 rounded-full px-1.5 py-0 text-[10px] font-normal"
                              >
                                {topic}
                              </Badge>
                            ) : null}
                          </span>
                          <time
                            dateTime={message.createdAt}
                            className="shrink-0 text-xs text-muted-foreground"
                          >
                            {formatDate(message.createdAt)}
                          </time>
                        </span>
                        <span
                          dir={dir}
                          className={`mt-1 block truncate text-xs text-muted-foreground ${
                            dir === "rtl" ? "text-right" : "text-left"
                          }`}
                        >
                          {body}
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </QueryList>
        </section>
      </div>
    </>
  );
}
