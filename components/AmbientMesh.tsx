export function AmbientMesh() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#141914]"
    >
      <div className="absolute -left-24 top-[-10%] h-[38rem] w-[38rem] animate-drift rounded-full bg-[#D88C5A]/[0.12] blur-3xl" />
      <div className="absolute right-[-12%] top-[18%] h-[32rem] w-[32rem] animate-drift-slow rounded-full bg-[#2A3529]/[0.16] blur-3xl" />
      <div className="absolute bottom-[-15%] left-[22%] h-[34rem] w-[34rem] animate-drift rounded-full bg-[#D88C5A]/[0.1] blur-3xl [animation-delay:-8s]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(200,209,190,0.06),transparent_55%)]" />
    </div>
  );
}
