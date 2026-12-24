import { useQuery } from "@tanstack/react-query";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  BriefcaseBusiness,
  ExternalLink,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  Moon,
  PanelsTopLeft,
  Sparkles,
  Sun,
} from "lucide-react";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { AdminLoading } from "@/features/admin/components/admin-states";
import { api } from "@/lib/api/client";
import { useAuth } from "@/lib/auth";
import { useTheme } from "@/lib/theme";

const navItems = [
  { to: "/admin", label: "Overview", icon: LayoutDashboard },
  { to: "/admin/content", label: "Site content", icon: PanelsTopLeft },
  { to: "/admin/projects", label: "Projects", icon: FolderKanban },
  { to: "/admin/skills", label: "Skills", icon: Sparkles },
  { to: "/admin/experience", label: "Experience", icon: BriefcaseBusiness },
  { to: "/admin/messages", label: "Messages", icon: Mail },
] as const;

const itemClass =
  "relative flex min-h-10 w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-foreground focus-visible:outline-2 focus-visible:outline-ring";

function Brand() {
  return (
    <Link to="/admin" className="flex items-center gap-3 rounded-lg px-1">
      <span
        aria-hidden
        className="grid size-9 place-items-center rounded-lg bg-primary font-display text-base font-extrabold text-primary-foreground"
      >
        Z
      </span>
      <span className="font-display text-sm font-bold">Portfolio admin</span>
    </Link>
  );
}

function SidebarContent({ onNavigate }: { onNavigate?: () => void }) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const messages = useQuery({ queryKey: ["messages"], queryFn: api.getMessages });
  const unread = messages.data?.filter((message) => !message.read).length ?? 0;

  return (
    <div className="flex h-full flex-col gap-4 p-4">
      <Brand />

      <nav aria-label="Dashboard" className="min-h-0 flex-1 overflow-y-auto">
        <ul className="space-y-1">
          {navItems.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                onClick={onNavigate}
                activeOptions={{ exact: item.to === "/admin" }}
                activeProps={{
                  className:
                    "bg-accent text-foreground before:absolute before:inset-y-2 before:start-0 before:w-1 before:rounded-full before:bg-primary",
                }}
                inactiveProps={{ className: "text-muted-foreground" }}
                className={itemClass}
              >
                <item.icon className="size-4" aria-hidden />
                {item.label}
                {item.to === "/admin/messages" && unread > 0 ? (
                  <span className="ms-auto min-w-6 rounded-full bg-primary px-1.5 text-center text-xs font-bold text-primary-foreground">
                    {unread}
                    <span className="sr-only"> unread</span>
                  </span>
                ) : null}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="space-y-1 border-t border-border/40 pt-3">
        <a
          href="/"
          target="_blank"
          rel="noreferrer"
          className={`${itemClass} text-muted-foreground`}
        >
          <ExternalLink className="size-4" aria-hidden />
          View site
        </a>
        <button
          type="button"
          onClick={toggleTheme}
          className={`${itemClass} text-muted-foreground`}
        >
          {theme === "dark" ? (
            <Sun className="size-4" aria-hidden />
          ) : (
            <Moon className="size-4" aria-hidden />
          )}
          {theme === "dark" ? "Light theme" : "Dark theme"}
        </button>
        <button type="button" onClick={logout} className={`${itemClass} text-muted-foreground`}>
          <LogOut className="size-4" aria-hidden />
          Sign out
        </button>
        <p className="truncate px-3 pt-2 text-xs text-muted-foreground" title={user?.email}>
          {user?.email}
        </p>
      </div>
    </div>
  );
}

export function AdminShell({ children }: { children: ReactNode }) {
  const { status } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (status === "anonymous") {
      void navigate({ to: "/admin/login", replace: true });
    }
  }, [status, navigate]);

  if (status !== "authenticated") {
    return <AdminLoading label="Loading dashboard…" />;
  }

  return (
    <div dir="ltr" lang="en" className="min-h-dvh bg-muted/40 md:flex">
      <a
        href="#admin-content"
        className="sr-only z-50 rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
      >
        Skip to content
      </a>

      {/* Stays one screen tall and pinned, however long the page is. */}
      <aside className="dark sticky top-0 hidden h-dvh w-64 shrink-0 bg-background text-foreground md:block">
        <SidebarContent />
      </aside>

      <header className="dark sticky top-0 z-40 flex items-center justify-between gap-3 bg-background px-3 py-2 text-foreground md:hidden">
        <Brand />
        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="size-11" aria-label="Open menu">
              <Menu aria-hidden />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" dir="ltr" className="dark w-72 p-0 text-foreground">
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <SheetDescription className="sr-only">Dashboard navigation</SheetDescription>
            <SidebarContent onNavigate={() => setMenuOpen(false)} />
          </SheetContent>
        </Sheet>
      </header>

      <main id="admin-content" tabIndex={-1} className="min-w-0 flex-1 p-4 outline-none md:p-8">
        <div className="mx-auto w-full max-w-5xl">{children}</div>
      </main>
    </div>
  );
}
