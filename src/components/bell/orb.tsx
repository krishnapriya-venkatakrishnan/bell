export function Orb() {
  return (
    <div className="relative flex items-center justify-center">
      <div className="orb-breathe relative size-56 sm:size-64">
        <div className="absolute inset-0 overflow-hidden rounded-full shadow-card">
          <div className="orb-rotate absolute -inset-1/2 bg-[conic-gradient(from_0deg,#FFD8E4,#E4D4FB,#CFE6FF,#D6F5E3,#FFD8E4)] blur-2xl" />
        </div>
        <div className="pointer-events-none absolute inset-0 rounded-full border border-white/60" />
      </div>
    </div>
  );
}
