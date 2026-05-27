import type { ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";

import { MobileBottomNav } from "@/components/MobileBottomNav";

type AppProps = {
  children: ReactNode;
  queryClient: QueryClient;
  hideNav?: boolean;
};

export function App({ children, queryClient, hideNav = false }: AppProps) {
  return (
    <QueryClientProvider client={queryClient}>
      <div className="relative mx-auto min-h-screen max-w-md bg-background">
        <main className={hideNav ? "" : "pb-24"}>{children}</main>
        {!hideNav && <MobileBottomNav />}
        <Toaster position="top-center" richColors />
      </div>
    </QueryClientProvider>
  );
}
