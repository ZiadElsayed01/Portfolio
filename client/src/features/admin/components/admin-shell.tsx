import { useNavigate } from "@tanstack/react-router";
import { LogOut, Menu } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Brand, SidebarContent } from "@/features/admin/components/admin-sidebar";
import { CarLoader } from "@/features/admin/components/car-loader";
import { ConfirmDialog } from "@/features/admin/components/confirm-dialog";
import { notify } from "@/features/admin/notify";
import { useArrival } from "@/features/admin/use-arrival";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/utils";

const SIDEBAR_KEY = "ziad_admin_sidebar";

export function AdminShell({ children }: { children: ReactNode }) {
  const { status, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const arrival = useArrival(status === "authenticated");
  const [confirmSignOut, setConfirmSignOut] = useState(false);
  // The shell only renders in the browser once signed in, so this can't break hydration.
  const [collapsed, setCollapsed] = useState(
    () => typeof window !== "undefined" && window.localStorage.getItem(SIDEBAR_KEY) === "closed",
  );
  const accountButton = useRef<HTMLButtonElement>(null);
  const openButton = useRef<HTMLButtonElement>(null);

  function toggleSidebar() {
    window.localStorage.setItem(SIDEBAR_KEY, collapsed ? "open" : "closed");
    setCollapsed(!collapsed);
  }

  function askToSignOut() {
    // The drawer goes first: the question shouldn't sit on top of another dialog.
    setMenuOpen(false);
    setConfirmSignOut(true);
  }

  useEffect(() => {
    if (status === "anonymous") {
      void navigate({ to: "/admin/login", replace: true });
    }
  }, [status, navigate]);

  if (status !== "authenticated" || arrival !== "arrived") {
    return <CarLoader label="Loading dashboard…" braking={arrival === "braking"} />;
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
      <aside
        className={cn(
          "sticky top-0 hidden h-dvh shrink-0 border-e border-sidebar-border bg-sidebar text-sidebar-foreground motion-safe:transition-[width] motion-safe:duration-200 md:block",
          collapsed ? "w-16" : "w-64",
        )}
      >
        <SidebarContent
          collapsed={collapsed}
          onToggle={toggleSidebar}
          onSignOut={askToSignOut}
          menuButtonRef={accountButton}
        />
      </aside>

      <header className="sticky top-0 z-40 flex items-center justify-between gap-3 border-b border-sidebar-border bg-sidebar px-3 py-2 text-sidebar-foreground md:hidden">
        <Brand />
        <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
          <SheetTrigger asChild>
            <Button
              ref={openButton}
              variant="ghost"
              size="icon"
              className="size-11"
              aria-label="Open menu"
            >
              <Menu aria-hidden />
            </Button>
          </SheetTrigger>
          <SheetContent
            side="left"
            dir="ltr"
            className="w-72 border-sidebar-border bg-sidebar p-0 text-sidebar-foreground"
          >
            <SheetTitle className="sr-only">Menu</SheetTitle>
            <SheetDescription className="sr-only">Dashboard navigation</SheetDescription>
            <SidebarContent onNavigate={() => setMenuOpen(false)} onSignOut={askToSignOut} />
          </SheetContent>
        </Sheet>
      </header>

      <main id="admin-content" tabIndex={-1} className="min-w-0 flex-1 p-3 outline-none md:p-4">
        {children}
      </main>

      <ConfirmDialog
        open={confirmSignOut}
        onOpenChange={setConfirmSignOut}
        icon={LogOut}
        title="Sign out of the dashboard?"
        description="You will need your email and password to get back in."
        confirmLabel="Sign out"
        cancelLabel="Stay signed in"
        onConfirm={() => {
          logout();
          notify.success("Signed out", "See you next time.");
        }}
        onCloseAutoFocus={(event) => {
          // No trigger element to return to, so send focus back to where it started.
          event.preventDefault();
          const desktop = accountButton.current;
          (desktop?.offsetParent ? desktop : openButton.current)?.focus();
        }}
      />
    </div>
  );
}
