import { cn } from "@/lib/utils";

export function StatCard({
  label,
  value,
  hint,
  className,
}: {
  label: string;
  value: string;
  hint?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "rounded-card border border-border bg-surface p-4 shadow-card",
        className
      )}
    >
      <p className="text-xs font-medium text-text-tertiary">{label}</p>
      <p className="mt-2 text-2xl font-semibold tabular-nums text-text">{value}</p>
      {hint ? <p className="mt-1 text-xs text-text-secondary">{hint}</p> : null}
    </div>
  );
}
