import { createFileRoute } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { fetchItems } from "@/lib/items";
import { Trash2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";

export const Route = createFileRoute("/admin/items")({
  head: () => ({ meta: [{ title: "Admin · Items" }, { name: "robots", content: "noindex" }] }),
  component: AdminItems,
});

function AdminItems() {
  const { data, refetch } = useQuery({ queryKey: ["items", "all"], queryFn: () => fetchItems() });
  const del = async (id: string) => {
    const { error } = await supabase.from("items").delete().eq("id", id);
    if (error) return toast.error(error.message);
    toast.success("Deleted");
    refetch();
  };
  return (
    <ul className="divide-y divide-border">
      {(data ?? []).map((it) => (
        <li key={it.id} className="flex items-center gap-3 py-3">
          <div className="h-12 w-12 rounded-xl bg-muted overflow-hidden shrink-0">
            {it.image_url && <img src={it.image_url} alt="" className="h-full w-full object-cover" />}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium truncate">{it.title}</p>
            <p className="text-[11px] text-muted-foreground">{it.type} · {it.category}</p>
          </div>
          <button onClick={() => del(it.id)} className="h-9 w-9 grid place-items-center rounded-full bg-secondary text-destructive">
            <Trash2 size={16} />
          </button>
        </li>
      ))}
    </ul>
  );
}
