import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { MobileHeader } from "@/components/MobileHeader";
import { LostItemCard } from "@/components/LostItemCard";
import { LoadingSkeleton } from "@/components/LoadingSkeleton";
import { EmptyState } from "@/components/EmptyState";
import { ItemModal } from "@/components/ItemModal";
import { fetchItems, type Item } from "@/lib/items";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Campus Lost & Found" },
      { name: "description", content: "Browse lost and found items on campus." },
    ],
  }),
  component: Feed,
});

const CHIPS = ["All", "Electronics", "Documents", "Bags", "Keys", "Accessories", "Stationery", "Misc"];

function Feed() {
  const [query, setQuery] = useState("");
  const [chip, setChip] = useState("All");
  const [open, setOpen] = useState<Item | null>(null);
  const { data, isLoading } = useQuery({ queryKey: ["items", "all"], queryFn: () => fetchItems() });

  const filtered = useMemo(() => {
    return (data ?? []).filter((i) => {
      const matchQ = !query || i.title.toLowerCase().includes(query.toLowerCase());
      const matchC = chip === "All" || i.category === chip;
      return matchQ && matchC;
    });
  }, [data, query, chip]);

  return (
    <div>
      <MobileHeader query={query} onQueryChange={setQuery} title="Campus" />
      <div className="px-4 pt-3 overflow-x-auto no-scrollbar">
        <div className="flex gap-2 pb-3">
          {CHIPS.map((c) => (
            <motion.button
              key={c}
              whileTap={{ scale: 0.95 }}
              onClick={() => setChip(c)}
              className={`shrink-0 px-3 h-8 rounded-full text-xs font-medium border ${
                chip === c
                  ? "bg-foreground text-background border-foreground"
                  : "bg-card text-foreground border-border"
              }`}
            >
              {c}
            </motion.button>
          ))}
        </div>
      </div>
      <div className="px-4">
        {isLoading ? (
          <LoadingSkeleton />
        ) : filtered.length === 0 ? (
          <EmptyState />
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {filtered.map((it, i) => (
              <LostItemCard key={it.id} item={it} index={i} onClick={() => setOpen(it)} />
            ))}
          </div>
        )}
      </div>
      <ItemModal item={open} onClose={() => setOpen(null)} />
    </div>
  );
}
