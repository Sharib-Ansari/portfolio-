export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-bg-primary"
      style={{ contain: 'strict' }}
    >
      {/* Primary top-left cosmic purple atmospheric wash */}
      <div
        className="animate-ambient-slow absolute -top-[20%] -left-[10%] h-[46rem] w-[46rem] rounded-full opacity-40"
        style={{
          background:
            'radial-gradient(circle, rgba(139, 92, 246, 0.34) 0%, rgba(139, 92, 246, 0.1) 38%, transparent 72%)',
        }}
      />

      {/* Right-side cyan & electric-blue spotlight wash behind hero portrait zone */}
      <div
        className="animate-ambient-reverse absolute top-[4%] -right-[10%] h-[44rem] w-[44rem] rounded-full opacity-35"
        style={{
          background:
            'radial-gradient(circle, rgba(56, 189, 248, 0.28) 0%, rgba(34, 211, 238, 0.1) 40%, transparent 72%)',
        }}
      />

      {/* Subtle mid-canvas depth sheen */}
      <div
        className="absolute top-[38%] left-[22%] h-[34rem] w-[48rem] rounded-full opacity-20"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(139, 92, 246, 0.2) 0%, rgba(34, 211, 238, 0.08) 45%, transparent 74%)',
        }}
      />

      {/* Lower ambient horizon glow */}
      <div
        className="absolute -bottom-[22%] left-1/2 h-[38rem] w-[58rem] -translate-x-1/2 rounded-full opacity-25"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(56, 189, 248, 0.2) 0%, rgba(139, 92, 246, 0.12) 45%, transparent 74%)',
        }}
      />

      {/* Subtle diagonal studio beam */}
      <div
        className="absolute -top-24 left-1/2 h-[36rem] w-[62rem] -translate-x-1/2 -rotate-12 opacity-25"
        style={{
          background:
            'radial-gradient(ellipse 60% 35% at 50% 45%, rgba(139, 92, 246, 0.18) 0%, rgba(56, 189, 248, 0.1) 45%, transparent 75%)',
        }}
      />

      {/* Fine architectural grid masked smoothly toward viewport edges */}
      <div
        className="bg-grid-pattern absolute inset-0 opacity-75"
        style={{
          maskImage:
            'radial-gradient(ellipse 88% 72% at 50% 22%, rgba(0, 0, 0, 0.92) 22%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 88% 72% at 50% 22%, rgba(0, 0, 0, 0.92) 22%, transparent 100%)',
        }}
      />

      {/* Very subtle noise/grain texture for tactile dark editorial finish */}
      <div
        className="absolute inset-0 opacity-[0.032] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '256px 256px',
        }}
      />

      {/* Soft top edge vignette */}
      <div
        className="absolute inset-x-0 top-0 h-36"
        style={{
          background:
            'linear-gradient(180deg, rgba(8, 9, 13, 0.78) 0%, transparent 100%)',
        }}
      />
    </div>
  );
}
