import { createFileRoute, Link, Outlet, useRouterState } from "@tanstack/react-router";
import { Shield, Package, Users } from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin" }, { name: "robots", content: "noindex" }] }),
  component: AdminLayout,
});

function AdminLayout() {
  const { location } = useRouterState();
  const tabs = [
    { to: "/admin", label: "Overview", icon: Shield, exact: true },
    { to: "/admin/items", label: "Items", icon: Package },
    { to: "/admin/users", label: "Users", icon: Users },
  ];
  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-30 bg-card border-b border-border px-4 py-3 flex items-center gap-2">
        <Shield size={18} className="text-primary" />
        <h1 className="font-semibold">Admin</h1>
      </header>
      <nav className="flex gap-2 p-3 overflow-x-auto border-b border-border bg-card">
        {tabs.map(({ to, label, icon: Icon, exact }) => {
          const active = exact ? location.pathname === to : location.pathname.startsWith(to);
          return (
            <Link key={to} to={to} className={`shrink-0 inline-flex items-center gap-1.5 px-3 h-9 rounded-full text-xs font-medium ${active ? "bg-primary text-primary-foreground" : "bg-secondary text-foreground"}`}>
              <Icon size={14} /> {label}
            </Link>
          );
        })}
      </nav>
      <div className="p-4">
        {location.pathname === "/admin" ? <Overview /> : <Outlet />}
      </div>
    </div>
  );
}

function Overview() {
  return (
    <div className="text-sm text-muted-foreground">
      <p>Hidden admin area. Use the tabs above to manage items and users.</p>
    </div>
  );
}
