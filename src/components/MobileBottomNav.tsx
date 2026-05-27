import { Link, useRouterState } from "@tanstack/react-router";
import { Home, Search, PackageSearch, Plus, User } from "lucide-react";
import { motion } from "framer-motion";

type Tab = { to: "/" | "/lost" | "/add" | "/found" | "/profile"; label: string; icon: typeof Home; primary?: boolean };
const tabs: Tab[] = [
  { to: "/", label: "Home", icon: Home },
  { to: "/lost", label: "Lost", icon: Search },
  { to: "/add", label: "", icon: Plus, primary: true },
  { to: "/found", label: "Found", icon: PackageSearch },
  { to: "/profile", label: "Profile", icon: User },
];

export function MobileBottomNav() {
  const { location } = useRouterState();
  return (
    <nav className="fixed bottom-0 inset-x-0 z-40 bg-card border-t border-border pb-[env(safe-area-inset-bottom)]">
      <ul className="flex items-end justify-around px-2 pt-2 pb-2">
        {tabs.map(({ to, label, icon: Icon, primary }) => {
          const active = location.pathname === to;
          if (primary) {
            return (
              <li key={to} className="-mt-7">
                <Link to={to} aria-label="Add">
                  <motion.div
                    whileTap={{ scale: 0.92 }}
                    className="h-14 w-14 rounded-full bg-primary text-primary-foreground grid place-items-center shadow-lg shadow-primary/30"
                  >
                    <Icon size={26} strokeWidth={2.5} />
                  </motion.div>
                </Link>
              </li>
            );
          }
          return (
            <li key={to} className="flex-1">
              <Link
                to={to}
                className={`flex flex-col items-center gap-0.5 py-1 ${active ? "text-primary" : "text-muted-foreground"}`}
              >
                <Icon size={22} strokeWidth={active ? 2.4 : 2} />
                <span className="text-[10px] font-medium">{label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
