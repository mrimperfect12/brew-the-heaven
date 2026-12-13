export function AmbientMesh() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-ivory"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_-10%,rgba(197,164,109,0.28),transparent_55%),radial-gradient(ellipse_at_90%_10%,rgba(100,31,50,0.12),transparent_50%),radial-gradient(ellipse_at_50%_110%,rgba(102,115,91,0.16),transparent_55%)]" />
      <div className="absolute -left-24 top-[-10%] h-[38rem] w-[38rem] animate-drift rounded-full bg-gold/[0.16] blur-3xl" />
      <div className="absolute right-[-12%] top-[22%] h-[32rem] w-[32rem] animate-drift-slow rounded-full bg-sage/[0.12] blur-3xl" />
      <div className="absolute bottom-[-18%] left-[24%] h-[34rem] w-[34rem] animate-drift rounded-full bg-burgundy/[0.08] blur-3xl [animation-delay:-8s]" />
      <div className="absolute inset-0 opacity-[0.035] [background-image:url('data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 width=%22160%22 height=%22160%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22/%3E%3C/filter%3E%3Crect width=%22160%22 height=%22160%22 filter=%22url(%23n)%22/%3E%3C/svg%3E')]" />
    </div>
  );
}
