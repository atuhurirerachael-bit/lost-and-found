import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { MobileHeader } from "@/components/MobileHeader";
import { LostItemCard } from "@/components/LostItemCard";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { EmptyState } from "@/components/EmptyState";
import { ItemModal } from "@/components/ItemModal";
import { fetchItems, type Item } from "@/lib/items";

export const Route = createFileRoute("/lost")({
  head: () => ({ meta: [{ title: "Lost Items" }, { name: "description", content: "Items reported lost." }] }),
  component: LostPage,
});

function LostPage() {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState<Item | null>(null);
  const { data, isLoading } = useQuery({ queryKey: ["items", "lost"], queryFn: () => fetchItems("lost") });
  const filtered = (data ?? []).filter((i) => !q || i.title.toLowerCase().includes(q.toLowerCase()));
  return (
    <div>
      <MobileHeader query={q} onQueryChange={setQ} title="Lost" />
      <div className="px-4 pt-3">
        {isLoading ? <LoadingSkeleton /> : filtered.length === 0 ? <EmptyState label="No lost items" /> : (
          <div className="grid grid-cols-2 gap-3">
            {filtered.map((it, i) => <LostItemCard key={it.id} item={it} index={i} onClick={() => setOpen(it)} />)}
          </div>
        )}
      </div>
      <ItemModal item={open} onClose={() => setOpen(null)} />
    </div>
  );
}
