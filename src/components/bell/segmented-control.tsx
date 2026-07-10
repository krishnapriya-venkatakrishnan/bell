"use client";

import { cn } from "@/lib/utils";

const VIEWS = [
  { key: "dashboard", label: "Dashboard" },
  { key: "proving-ground", label: "Proving Ground" },
] as const;

export type BellView = (typeof VIEWS)[number]["key"];

export function SegmentedControl({
  value,
  onChange,
}: {
  value: BellView;
  onChange: (view: BellView) => void;
}) {
  return (
    <div className="inline-flex items-center gap-1 rounded-pill bg-surface-muted p-1">
      {VIEWS.map((view) => (
        <button
          key={view.key}
          type="button"
          onClick={() => onChange(view.key)}
          className={cn(
            "rounded-pill px-4 py-1.5 text-sm font-medium transition-colors",
            value === view.key
              ? "bg-surface text-text shadow-card"
              : "text-text-secondary hover:text-text"
          )}
        >
          {view.label}
        </button>
      ))}
    </div>
  );
}
