import { Tag } from "lucide-react";

export function Logo() {
  return (
    <div
      className="group flex items-center gap-3 p-2 text-sidebar-foreground"
      aria-label="DealFinder homepage"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground transition-transform duration-300 group-hover:rotate-12">
        <Tag className="h-6 w-6" />
      </div>
      <span className="text-xl font-bold">DealFinder</span>
    </div>
  );
}
