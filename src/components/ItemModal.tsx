import { AnimatePresence, motion } from "framer-motion";
import { X, MapPin, Calendar, Tag, User, Phone, Hash } from "lucide-react";
import type { Item } from "@/lib/items";

type Props = { item: Item | null; onClose: () => void };

export function ItemModal({ item, onClose }: Props) {
  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center"
        >
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: "spring", damping: 28, stiffness: 280 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-card w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl overflow-hidden max-h-[92vh] overflow-y-auto"
          >
            <div className="relative aspect-[4/3] bg-muted">
              {item.image_url && (
                <img src={item.image_url} alt={item.title} className="absolute inset-0 h-full w-full object-cover" />
              )}
              <button
                onClick={onClose}
                className="absolute top-3 right-3 h-9 w-9 rounded-full bg-background/90 grid place-items-center"
              >
                <X size={18} />
              </button>
              <span
                className={`absolute top-3 left-3 text-[10px] font-semibold uppercase px-2 py-1 rounded-full ${
                  item.type === "lost" ? "bg-destructive text-destructive-foreground" : "bg-primary text-primary-foreground"
                }`}
              >
                {item.type}
              </span>
            </div>
            <div className="p-4 space-y-3">
              <h2 className="text-lg font-bold">{item.title}</h2>
              <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1 bg-secondary px-2 py-1 rounded-full"><Tag size={12} />{item.category}</span>
                <span className="inline-flex items-center gap-1 bg-secondary px-2 py-1 rounded-full"><MapPin size={12} />{item.location || "—"}</span>
                <span className="inline-flex items-center gap-1 bg-secondary px-2 py-1 rounded-full"><Calendar size={12} />{new Date(item.created_at).toLocaleDateString()}</span>
              </div>
              {item.description && <p className="text-sm text-foreground/80">{item.description}</p>}

              {(item.owner_name || item.owner_phone || item.owner_reg) && (
                <div className="rounded-2xl bg-secondary/60 p-3 space-y-2">
                  {item.owner_name && (
                    <div className="flex items-center gap-2 text-sm"><User size={14} className="text-muted-foreground" />{item.owner_name}</div>
                  )}
                  {item.owner_reg && (
                    <div className="flex items-center gap-2 text-sm"><Hash size={14} className="text-muted-foreground" />{item.owner_reg}</div>
                  )}
                  {item.owner_phone && (
                    <div className="flex items-center gap-2 text-sm"><Phone size={14} className="text-muted-foreground" />{item.owner_phone}</div>
                  )}
                </div>
              )}

              {item.owner_phone ? (
                <a href={`tel:${item.owner_phone}`} className="w-full h-12 rounded-2xl bg-primary text-primary-foreground font-semibold active:scale-[0.98] transition flex items-center justify-center gap-2">
                  <Phone size={16} /> Call
                </a>
              ) : (
                <button className="w-full h-12 rounded-2xl bg-secondary text-foreground font-semibold">
                  No contact
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
