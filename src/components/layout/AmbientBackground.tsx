import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { useTheme } from '../../context/ThemeContext';

export function AmbientBackground() {
  const { theme } = useTheme();
  const shouldReduceMotion = useReducedMotion() ?? false;
  const { scrollYProgress } = useScroll();

  const orbLeftY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const orbRightY = useTransform(scrollYProgress, [0, 1], [0, 85]);
  const midGlowY = useTransform(scrollYProgress, [0, 1], [40, -60]);
  const beamRotate = useTransform(scrollYProgress, [0, 1], [-12, -5]);

  const isLight = theme === 'light';

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-bg-primary transition-colors duration-300"
      style={{ contain: 'strict' }}
    >
      {/* Primary top-left ambient orb (scroll parallax + subtle CSS drift) */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: orbLeftY }}
        className="absolute -top-[20%] -left-[10%] h-[46rem] w-[46rem]"
      >
        <div
          className={`animate-ambient-slow h-full w-full rounded-full ${
            isLight ? 'opacity-55' : 'opacity-42'
          }`}
          style={{
            background: isLight
              ? 'radial-gradient(circle, rgba(112, 87, 232, 0.18) 0%, rgba(112, 87, 232, 0.06) 40%, transparent 72%)'
              : 'radial-gradient(circle, rgba(139, 92, 246, 0.34) 0%, rgba(139, 92, 246, 0.1) 38%, transparent 72%)',
          }}
        />
      </motion.div>

      {/* Right-side cyan & blue spotlight wash behind hero portrait zone */}
      <motion.div
        style={shouldReduceMotion ? undefined : { y: orbRightY }}
        className="absolute top-[4%] -right-[10%] h-[44rem] w-[44rem]"
      >
        <div
          className={`animate-ambient-reverse h-full w-full rounded-full ${
            isLight ? 'opacity-55' : 'opacity-36'
          }`}
          style={{
            background: isLight
              ? 'radial-gradient(circle, rgba(57, 134, 223, 0.16) 0%, rgba(22, 166, 181, 0.08) 42%, transparent 72%)'
              : 'radial-gradient(circle, rgba(56, 189, 248, 0.28) 0%, rgba(34, 211, 238, 0.1) 40%, transparent 72%)',
          }}
        />
      </motion.div>

      {/* Subtle mid-canvas depth sheen with scroll parallax */}
      <motion.div
        style={{
          y: shouldReduceMotion ? 0 : midGlowY,
          background: isLight
            ? 'radial-gradient(ellipse at center, rgba(112, 87, 232, 0.11) 0%, rgba(22, 166, 181, 0.06) 45%, transparent 74%)'
            : 'radial-gradient(ellipse at center, rgba(139, 92, 246, 0.2) 0%, rgba(34, 211, 238, 0.08) 45%, transparent 74%)',
        }}
        className={`absolute top-[38%] left-[20%] h-[34rem] w-[50rem] rounded-full ${
          isLight ? 'opacity-45' : 'opacity-22'
        }`}
      />

      {/* Lower ambient horizon glow */}
      <div
        className={`absolute -bottom-[22%] left-1/2 h-[38rem] w-[58rem] -translate-x-1/2 rounded-full ${
          isLight ? 'opacity-40' : 'opacity-26'
        }`}
        style={{
          background: isLight
            ? 'radial-gradient(ellipse at center, rgba(57, 134, 223, 0.14) 0%, rgba(112, 87, 232, 0.09) 45%, transparent 74%)'
            : 'radial-gradient(ellipse at center, rgba(56, 189, 248, 0.2) 0%, rgba(139, 92, 246, 0.12) 45%, transparent 74%)',
        }}
      />

      {/* Subtle diagonal studio beam */}
      <motion.div
        className={`absolute -top-24 left-1/2 h-[36rem] w-[62rem] -translate-x-1/2 ${
          isLight ? 'opacity-40' : 'opacity-26'
        }`}
        style={{
          rotate: shouldReduceMotion ? -12 : beamRotate,
          background: isLight
            ? 'radial-gradient(ellipse 60% 35% at 50% 45%, rgba(112, 87, 232, 0.12) 0%, rgba(57, 134, 223, 0.07) 45%, transparent 75%)'
            : 'radial-gradient(ellipse 60% 35% at 50% 45%, rgba(139, 92, 246, 0.18) 0%, rgba(56, 189, 248, 0.1) 45%, transparent 75%)',
        }}
      />

      {/* Fine architectural grid masked smoothly toward viewport edges */}
      <div
        className="bg-grid-pattern absolute inset-0 opacity-80"
        style={{
          maskImage:
            'radial-gradient(ellipse 88% 72% at 50% 22%, rgba(0, 0, 0, 0.92) 22%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 88% 72% at 50% 22%, rgba(0, 0, 0, 0.92) 22%, transparent 100%)',
        }}
      />

      {/* Subtle grain texture */}
      <div
        className="absolute inset-0 mix-blend-overlay"
        style={{
          opacity: 'var(--noise-opacity)',
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundRepeat: 'repeat',
          backgroundSize: '256px 256px',
        }}
      />

      {/* Soft top edge vignette / pearl header wash */}
      <div
        className="absolute inset-x-0 top-0 h-36"
        style={{
          background: isLight
            ? 'linear-gradient(180deg, rgba(244, 246, 252, 0.8) 0%, transparent 100%)'
            : 'linear-gradient(180deg, rgba(8, 9, 13, 0.78) 0%, transparent 100%)',
        }}
      />
    </div>
  );
}
