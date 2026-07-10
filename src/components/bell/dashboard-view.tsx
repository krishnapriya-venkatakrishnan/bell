import { StatCard } from "@/components/bell/stat-card";

export function DashboardView() {
  return (
    <div className="flex h-full flex-col gap-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard label="Room status" value="—" hint="No booking yet" />
        <StatCard label="Current booking" value="—" hint="No booking yet" />
        <StatCard label="Deposit" value="—" hint="Not secured" />
      </div>

      <div className="rounded-card border border-border bg-surface p-4 shadow-card">
        <p className="text-xs font-medium text-text-tertiary">Special requests</p>
        <div className="mt-3 flex min-h-16 items-center justify-center rounded-control bg-surface-muted text-sm text-text-tertiary">
          No requests yet
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col rounded-card border border-border bg-surface p-4 shadow-card">
        <p className="text-xs font-medium text-text-tertiary">Event log</p>
        <div className="mt-3 flex flex-1 items-center justify-center rounded-control bg-surface-muted text-sm text-text-tertiary">
          Events will appear here as the call happens
        </div>
      </div>
    </div>
  );
}
