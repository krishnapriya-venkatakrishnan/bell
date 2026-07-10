import { Orb } from "@/components/bell/orb";

export function VoicePanel() {
  return (
    <section className="flex h-full flex-col items-center justify-center gap-6 px-8">
      <Orb />
      <div className="flex flex-col items-center gap-1 text-center">
        <p className="text-base font-medium text-text">Hi, I&apos;m Bell.</p>
        <p className="text-sm text-text-secondary">
          Tap to start a call with the front desk.
        </p>
      </div>
    </section>
  );
}
