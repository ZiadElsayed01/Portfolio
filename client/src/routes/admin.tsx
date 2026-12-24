import { createFileRoute, Outlet, useChildMatches } from "@tanstack/react-router";

import { Toaster } from "@/components/ui/sonner";
import { AdminShell } from "@/features/admin/components/admin-shell";
import { AuthProvider } from "@/lib/auth";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [{ title: "Admin — Ziad El-Sayed" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: AdminLayout,
});

function AdminLayout() {
  // Decide from the matched route, not the URL. The URL changes to /admin/login
  // before the login page has loaded, while <Outlet /> still renders the old
  // protected page, which would show it without the guard.
  const isLogin = useChildMatches({
    select: (matches) => matches.some((match) => match.routeId === "/admin/login"),
  });

  return (
    <AuthProvider>
      {isLogin ? (
        <Outlet />
      ) : (
        <AdminShell>
          <Outlet />
        </AdminShell>
      )}
      {/* The toasts draw themselves (see features/admin/notify), so no default skin. */}
      <Toaster position="bottom-right" dir="ltr" toastOptions={{}} />
    </AuthProvider>
  );
}
