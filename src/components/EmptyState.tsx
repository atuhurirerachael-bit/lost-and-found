import { PackageOpen } from "lucide-react";

export function EmptyState({ label = "Nothing here yet" }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-muted-foreground">
      <div className="h-16 w-16 rounded-full bg-secondary grid place-items-center mb-3">
        <PackageOpen size={26} />
      </div>
      <p className="text-sm">{label}</p>
    </div>
  );
}
