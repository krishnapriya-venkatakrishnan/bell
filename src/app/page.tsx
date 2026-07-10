import { Header } from "@/components/bell/header";
import { VoicePanel } from "@/components/bell/voice-panel";
import { DashboardPanel } from "@/components/bell/dashboard-panel";

export default function Home() {
  return (
    <div className="flex h-full flex-col">
      <Header />
      <main className="flex min-h-0 flex-1">
        <div className="flex w-[44%] flex-col bg-bg">
          <VoicePanel />
        </div>
        <div className="w-px shrink-0 bg-border" />
        <div className="flex w-[56%] flex-col bg-bg">
          <DashboardPanel />
        </div>
      </main>
    </div>
  );
}
