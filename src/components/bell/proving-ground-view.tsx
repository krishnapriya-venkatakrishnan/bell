import { StatCard } from "@/components/bell/stat-card";

export function ProvingGroundView() {
  return (
    <div className="flex h-full flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Scenarios passed" value="—" />
        <StatCard label="Breaks caught" value="—" />
        <StatCard label="False alarms" value="—" />
      </div>

      <div className="flex min-h-0 flex-1 flex-col rounded-card border border-border bg-surface p-4 shadow-card">
        <p className="text-xs font-medium text-text-tertiary">Scenarios</p>
        <div className="mt-3 flex flex-1 items-center justify-center rounded-control bg-surface-muted text-sm text-text-tertiary">
          Scripted scenarios and verdicts will appear here
        </div>
      </div>
    </div>
  );
}
