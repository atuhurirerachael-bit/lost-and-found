import { MapPin, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import type { Item } from "@/lib/items";

type Props = {
  item: Item;
  onClick?: () => void;
  index?: number;
};

export function LostItemCard({ item, onClick, index = 0 }: Props) {
  const isLost = item.type === "lost";
  return (
    <motion.button
      onClick={onClick}
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(index, 8) * 0.04 }}
      whileTap={{ scale: 0.98 }}
      className="w-full text-left bg-card rounded-2xl overflow-hidden shadow-sm border border-border"
    >
      <div className="relative aspect-[4/3] bg-muted">
        {item.image_url && (
          <img
            src={item.image_url}
            alt={item.title}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        <span
          className={`absolute top-2 left-2 text-[10px] font-semibold uppercase tracking-wide px-2 py-1 rounded-full ${
            isLost ? "bg-destructive text-destructive-foreground" : "bg-primary text-primary-foreground"
          }`}
        >
          {item.type}
        </span>
      </div>
      <div className="p-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-semibold text-sm truncate">{item.title}</h3>
          <span className="text-[10px] px-2 py-0.5 rounded-full bg-secondary text-secondary-foreground shrink-0">
            {item.category}
          </span>
        </div>
        <div className="mt-1.5 flex items-center gap-3 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1 truncate">
            <MapPin size={11} /> {item.location || "—"}
          </span>
          <span className="flex items-center gap-1 shrink-0">
            <Calendar size={11} /> {new Date(item.created_at).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
          </span>
        </div>
      </div>
    </motion.button>
  );
}
