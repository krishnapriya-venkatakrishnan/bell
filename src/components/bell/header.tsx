import { Bell } from "lucide-react";

export function Header() {
  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b border-border px-6">
      <div className="flex size-7 items-center justify-center rounded-full bg-brand-accent-soft text-brand-accent">
        <Bell className="size-4" strokeWidth={2} />
      </div>
      <span className="text-sm font-medium tracking-tight text-text">Bell</span>
    </header>
  );
}
