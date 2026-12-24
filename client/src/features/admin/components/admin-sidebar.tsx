import { useQuery } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  BriefcaseBusiness,
  EllipsisVertical,
  ExternalLink,
  FolderKanban,
  LayoutDashboard,
  LogOut,
  Mail,
  Moon,
  PanelLeftClose,
  PanelLeftOpen,
  PanelsTopLeft,
  Sparkles,
  Sun,
} from "lucide-react";
import type { Ref } from "react";

import heroAsset from "@/assets/hero-480.webp";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { api, imageSrc } from "@/lib/api/client";
import { useAuth } from "@/lib/auth";
import { withDefaults } from "@/lib/site/settings";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";

const navItems = [
  { to: "/admin", label: "Overview", icon: LayoutDashboard },
  { to: "/admin/content", label: "Site content", icon: PanelsTopLeft },
  { to: "/admin/projects", label: "Projects", icon: FolderKanban },
  { to: "/admin/skills", label: "Skills", icon: Sparkles },
  { to: "/admin/experience", label: "Experience", icon: BriefcaseBusiness },
  { to: "/admin/messages", label: "Messages", icon: Mail },
] as const;

const itemClass =
  "relative flex min-h-10 w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium whitespace-nowrap transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:outline-2 focus-visible:outline-sidebar-ring";

const iconButtonClass =
  "grid size-10 shrink-0 cursor-pointer place-items-center rounded-lg text-muted-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:outline-2 focus-visible:outline-sidebar-ring";

/** The picture and name the site shows on its home page. */
export function Brand({ collapsed = false }: { collapsed?: boolean }) {
  const settings = useQuery({ queryKey: ["settings"], queryFn: api.getSettings });
  // Nothing until the answer is in, so the built-in texts don't flash before the saved ones.
  const site = settings.isPending ? null : withDefaults(settings.data ?? {});
  const name = site ? site.name.en || site.name.ar : "";

  return (
    <Link
      to="/admin"
      aria-label={collapsed ? name || "Overview" : undefined}
      className="flex min-w-0 items-center gap-3 rounded-lg focus-visible:outline-2 focus-visible:outline-sidebar-ring"
    >
      {site ? (
        <img
          src={site.heroImage ? imageSrc(site.heroImage) : heroAsset}
          alt=""
          width={40}
          height={40}
          className="size-10 shrink-0 rounded-full border border-sidebar-border object-cover"
        />
      ) : (
        <Skeleton className="size-10 shrink-0 rounded-full" />
      )}
      {collapsed ? null : site ? (
        <span className="truncate font-display text-sm font-bold">{name}</span>
      ) : (
        <Skeleton className="h-4 w-24" />
      )}
    </Link>
  );
}

export function SidebarContent({
  collapsed = false,
  onToggle,
  onNavigate,
  onSignOut,
  menuButtonRef,
}: {
  collapsed?: boolean;
  /** Left out where the sidebar is a drawer, which closes on its own. */
  onToggle?: () => void;
  onNavigate?: () => void;
  onSignOut: () => void;
  menuButtonRef?: Ref<HTMLButtonElement>;
}) {
  const { user } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const messages = useQuery({ queryKey: ["messages"], queryFn: api.getMessages });
  const unread = messages.data?.filter((message) => !message.read).length ?? 0;
  const toggleLabel = collapsed ? "Open sidebar" : "Close sidebar";

  return (
    <div className={cn("flex h-full flex-col gap-4 py-4", collapsed ? "px-3" : "px-4")}>
      <div
        className={cn(
          "flex items-center gap-2",
          collapsed ? "flex-col" : "justify-between",
          // Room for the drawer's own close button.
          !onToggle && "pe-8",
        )}
      >
        <Brand collapsed={collapsed} />
        {onToggle ? (
          <button
            type="button"
            onClick={onToggle}
            aria-label={toggleLabel}
            aria-expanded={!collapsed}
            className={iconButtonClass}
          >
            {collapsed ? (
              <PanelLeftOpen className="size-4" aria-hidden />
            ) : (
              <PanelLeftClose className="size-4" aria-hidden />
            )}
          </button>
        ) : null}
      </div>

      <nav aria-label="Dashboard" className="min-h-0 flex-1 overflow-y-auto">
        <ul className="space-y-1">
          {navItems.map((item) => {
            const badge = item.to === "/admin/messages" && unread > 0;
            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  onClick={onNavigate}
                  activeOptions={{ exact: item.to === "/admin" }}
                  activeProps={{
                    className:
                      "bg-sidebar-accent text-sidebar-accent-foreground before:absolute before:inset-y-2 before:start-0 before:w-1 before:rounded-full before:bg-sidebar-primary",
                  }}
                  inactiveProps={{ className: "text-muted-foreground" }}
                  className={cn(itemClass, collapsed && "justify-center px-0")}
                >
                  <item.icon className="size-4 shrink-0" aria-hidden />
                  <span className={collapsed ? "sr-only" : undefined}>{item.label}</span>
                  {badge ? (
                    <span
                      className={
                        collapsed
                          ? "absolute end-2 top-2 size-2 rounded-full bg-primary"
                          : "ms-auto min-w-6 rounded-full bg-primary px-1.5 text-center text-xs font-bold text-primary-foreground"
                      }
                    >
                      <span className={collapsed ? "sr-only" : undefined}>{unread}</span>
                      <span className="sr-only"> unread</span>
                    </span>
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div
        className={cn(
          "flex items-center gap-2 border-t border-sidebar-border pt-3",
          collapsed ? "justify-center" : "justify-between",
        )}
      >
        {collapsed ? null : (
          <p className="min-w-0 truncate ps-1 text-xs text-muted-foreground" title={user?.email}>
            {user?.email}
          </p>
        )}
        <DropdownMenu dir="ltr">
          <DropdownMenuTrigger
            ref={menuButtonRef}
            aria-label="Account menu"
            title="Account menu"
            className={iconButtonClass}
          >
            <EllipsisVertical className="size-4" aria-hidden />
          </DropdownMenuTrigger>
          <DropdownMenuContent
            side={collapsed ? "right" : "top"}
            align="end"
            sideOffset={8}
            className="w-52"
          >
            {collapsed ? (
              <>
                <DropdownMenuLabel className="truncate text-xs font-normal text-muted-foreground">
                  {user?.email}
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
              </>
            ) : null}
            <DropdownMenuItem asChild className="min-h-10 cursor-pointer gap-3">
              <a href="/" target="_blank" rel="noreferrer">
                <ExternalLink aria-hidden />
                View site
              </a>
            </DropdownMenuItem>
            <DropdownMenuItem onSelect={toggleTheme} className="min-h-10 cursor-pointer gap-3">
              {theme === "dark" ? <Sun aria-hidden /> : <Moon aria-hidden />}
              {theme === "dark" ? "Light theme" : "Dark theme"}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem
              onSelect={onSignOut}
              className="min-h-10 cursor-pointer gap-3 text-destructive focus:text-destructive"
            >
              <LogOut aria-hidden />
              Sign out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </div>
  );
}
