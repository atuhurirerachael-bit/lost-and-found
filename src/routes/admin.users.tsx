import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/admin/users")({
  head: () => ({ meta: [{ title: "Admin · Users" }, { name: "robots", content: "noindex" }] }),
  component: AdminUsers,
});

function AdminUsers() {
  const [users, setUsers] = useState<Array<{ id: string; name: string | null; email: string | null }>>([]);
  useEffect(() => {
    supabase.from("profiles").select("id,name,email").then(({ data }) => setUsers(data ?? []));
  }, []);
  return (
    <ul className="divide-y divide-border">
      {users.map((u) => (
        <li key={u.id} className="flex items-center gap-3 py-3">
          <div className="h-10 w-10 rounded-full bg-primary text-primary-foreground grid place-items-center text-sm font-bold">
            {(u.name ?? u.email ?? "?")[0].toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{u.name ?? "—"}</p>
            <p className="text-[11px] text-muted-foreground truncate">{u.email}</p>
          </div>
        </li>
      ))}
      {users.length === 0 && <p className="text-sm text-muted-foreground py-6 text-center">No users yet</p>}
    </ul>
  );
}
