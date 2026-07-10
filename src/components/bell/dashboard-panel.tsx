"use client";

import { useState } from "react";
import { SegmentedControl, type BellView } from "@/components/bell/segmented-control";
import { DashboardView } from "@/components/bell/dashboard-view";
import { ProvingGroundView } from "@/components/bell/proving-ground-view";

export function DashboardPanel() {
  const [view, setView] = useState<BellView>("dashboard");

  return (
    <section className="flex h-full flex-col gap-4 overflow-hidden p-6">
      <div className="flex shrink-0 items-center justify-between">
        <SegmentedControl value={view} onChange={setView} />
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">
        {view === "dashboard" ? <DashboardView /> : <ProvingGroundView />}
      </div>
    </section>
  );
}
