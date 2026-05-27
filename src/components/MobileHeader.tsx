import { SlidersHorizontal, Search } from "lucide-react";
import { motion } from "framer-motion";
import logo from "@/assets/logo.png";

type Props = {
  query: string;
  onQueryChange: (v: string) => void;
  title?: string;
};

export function MobileHeader({ query, onQueryChange, title = "Campus" }: Props) {
  return (
    <header className="sticky top-0 z-30 bg-background/85 backdrop-blur-md border-b border-border">
      <div className="px-4 pt-3 pb-2 flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2"
        >
          <img src={logo} alt="Logo" className="h-8 w-8 rounded-lg" />
          <h1 className="text-xl font-bold tracking-tight text-foreground">
            {title}
            <span className="text-primary">.</span>
          </h1>
        </motion.div>
        <button
          aria-label="Filters"
          className="h-10 w-10 grid place-items-center rounded-full bg-secondary text-foreground active:scale-95 transition"
        >
          <SlidersHorizontal size={18} />
        </button>
      </div>
      <div className="px-4 pb-3">
        <div className="flex items-center gap-2 bg-secondary rounded-2xl px-3 h-11">
          <Search size={18} className="text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => onQueryChange(e.target.value)}
            placeholder="Search"
            className="flex-1 bg-transparent outline-none text-sm placeholder:text-muted-foreground"
          />
        </div>
      </div>
    </header>
  );
}
