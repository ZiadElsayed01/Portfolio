import { createFileRoute, Outlet, useLocation } from "@tanstack/react-router";

import { AdminShell } from "@/features/admin/components/admin-shell";
import { AuthProvider } from "@/lib/auth";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Admin — Ziad El-Sayed" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminLayout,
});

function AdminLayout() {
  const location = useLocation();
  const isLogin = location.pathname.replace(/\/+$/, "") === "/admin/login";

  return (
    <AuthProvider>
      {isLogin ? (
        <Outlet />
      ) : (
        <AdminShell>
          <Outlet />
        </AdminShell>
      )}
    </AuthProvider>
  );
}
