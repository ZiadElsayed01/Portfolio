import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { BriefcaseBusiness, FolderKanban, Mail, Sparkles } from "lucide-react";

import { AdminPageHeader } from "@/features/admin/components/admin-ui";
import { api } from "@/lib/api/client";

export const Route = createFileRoute("/admin/")({
  component: AdminOverview,
});

function AdminOverview() {
  const projects = useQuery({ queryKey: ["projects"], queryFn: api.getProjects });
  const skills = useQuery({ queryKey: ["skills"], queryFn: api.getSkills });
  const experience = useQuery({ queryKey: ["experience"], queryFn: api.getExperience });
  const messages = useQuery({ queryKey: ["messages"], queryFn: api.getMessages });

  const unread = messages.data?.filter((message) => !message.read).length ?? 0;

  const cards = [
    {
      to: "/admin/projects" as const,
      label: "Projects",
      value: projects.data ? String(projects.data.length) : "—",
      icon: FolderKanban,
    },
    {
      to: "/admin/skills" as const,
      label: "Skill groups",
      value: skills.data ? String(skills.data.length) : "—",
      icon: Sparkles,
    },
    {
      to: "/admin/experience" as const,
      label: "Experience entries",
      value: experience.data ? String(experience.data.length) : "—",
      icon: BriefcaseBusiness,
    },
    {
      to: "/admin/messages" as const,
      label: "Messages",
      value: messages.data ? `${messages.data.length} (${unread} unread)` : "—",
      icon: Mail,
    },
  ];

  return (
    <>
      <AdminPageHeader
        title="Overview"
        description="Manage the content shown across your portfolio."
      />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.to}
            to={card.to}
            className="surface-panel flex items-center gap-4 p-5 transition-colors hover:bg-accent"
          >
            <span className="grid size-11 place-items-center rounded-lg bg-primary/10 text-primary">
              <card.icon className="size-5" />
            </span>
            <div>
              <p className="text-2xl font-bold">{card.value}</p>
              <p className="text-xs text-muted-foreground">{card.label}</p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
