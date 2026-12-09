import { type MouseEvent, useEffect, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowDown, ArrowRight, Github, Linkedin, Mail, Sparkles } from 'lucide-react';
import profilePhoto from '../../assets/profile.jpg';
import { portfolioData } from '../../data/portfolio';
import { usePointerFine } from '../../hooks/usePointerFine';
import { MagneticButton } from '../motion/MagneticButton';
import { TextReveal } from '../motion/TextReveal';
import { EASE_OUT_EXPO, MOTION_DURATION } from '../motion/tokens';

function useRoleCycle(roles: string[], disabled: boolean) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (disabled || roles.length <= 1) {
      return;
    }

    const intervalId = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length);
    }, 2800);

    return () => window.clearInterval(intervalId);
  }, [disabled, roles]);

  return roles[disabled ? 0 : index] ?? '';
}

export function Hero() {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const isPointerFine = usePointerFine();
  const parallaxEnabled = isPointerFine && !shouldReduceMotion;

  const activeRole = useRoleCycle(portfolioData.hero.roles, shouldReduceMotion);
  const verifiedSocials = portfolioData.socials.filter((item) => Boolean(item.url));

  // Pointer parallax values for desktop portrait composition
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 140, damping: 22, mass: 0.5 });
  const smoothY = useSpring(pointerY, { stiffness: 140, damping: 22, mass: 0.5 });

  const frameRotateY = useTransform(smoothX, [-0.5, 0.5], [-3, 3]);
  const frameRotateX = useTransform(smoothY, [-0.5, 0.5], [3, -3]);
  const glowShiftX = useTransform(smoothX, [-0.5, 0.5], [-18, 18]);
  const glowShiftY = useTransform(smoothY, [-0.5, 0.5], [-18, 18]);

  const handlePortraitPointerMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!parallaxEnabled) {
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const normalizedX = (event.clientX - rect.left) / rect.width - 0.5;
    const normalizedY = (event.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(normalizedX);
    pointerY.set(normalizedY);
  };

  const handlePortraitPointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const pillars = [
    {
      title: portfolioData.hero.focusPillars.primaryTitle,
      sub: portfolioData.hero.focusPillars.primarySub,
      border: false,
    },
    {
      title: portfolioData.hero.focusPillars.stackTitle,
      sub: portfolioData.hero.focusPillars.stackSub,
      border: true,
    },
    {
      title: portfolioData.hero.focusPillars.projectsTitle,
      sub: portfolioData.hero.focusPillars.projectsSub,
      border: true,
    },
  ];

  return (
    <section
      id="home"
      aria-label="Hero introduction"
      className="relative flex min-h-[100dvh] items-center overflow-x-clip pt-24 pb-14 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24"
    >
      <div className="container-portfolio relative z-10 w-full">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10 xl:gap-14">
          {/* LEFT COLUMN — PERSONAL INTRODUCTION */}
          <div className="min-w-0 lg:col-span-7">
            {/* Staggered Availability Badge */}
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 12, scale: 0.94, filter: 'blur(6px)' }
              }
              animate={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, scale: 1, filter: 'blur(0px)' }
              }
              transition={{ duration: shouldReduceMotion ? 0.2 : 0.48, ease: EASE_OUT_EXPO }}
              className="mb-5 inline-flex max-w-full items-center gap-2 rounded-full border border-border-subtle bg-bg-card/85 px-3.5 py-1.5 shadow-[var(--shadow)] backdrop-blur-md sm:mb-6 sm:gap-2.5 sm:px-4"
            >
              <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                {!shouldReduceMotion && (
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-cyan opacity-75" />
                )}
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-cyan" />
              </span>
              <span className="text-[11px] leading-snug font-medium tracking-wide uppercase text-text-secondary sm:text-xs sm:tracking-wider">
                {portfolioData.hero.availabilityLabel}
              </span>
            </motion.div>

            {/* Personal Intro Greeting (Blur-to-Sharp Entrance) */}
            <motion.p
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, x: -16, filter: 'blur(6px)' }
              }
              animate={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 1, x: 0, filter: 'blur(0px)' }
              }
              transition={{
                duration: shouldReduceMotion ? 0.2 : 0.48,
                delay: shouldReduceMotion ? 0 : 0.08,
                ease: EASE_OUT_EXPO,
              }}
              className="mb-3 font-jakarta text-base font-semibold tracking-wide text-accent-blue-text sm:text-lg"
            >
              {portfolioData.hero.greeting} {portfolioData.hero.name}.
            </motion.p>

            {/* Word-by-Word Masked Editorial Display Headline */}
            <h1 className="font-display mb-6 text-[1.95rem] font-bold leading-[1.08] tracking-[-0.03em] text-text-primary sm:text-5xl md:text-6xl xl:text-[4.25rem]">
              <span className="block pb-1">
                <TextReveal
                  text={portfolioData.hero.headlinePrimary}
                  trigger="mount"
                  delay={0.12}
                  wordDelay={0.055}
                />
              </span>
              <span className="block pb-1">
                <TextReveal
                  text={portfolioData.hero.headlineAccent}
                  trigger="mount"
                  delay={0.26}
                  wordDelay={0.065}
                  wordClassName="text-gradient"
                />
              </span>
            </h1>

            {/* Animated Professional Role Strip */}
            <motion.div
              initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: shouldReduceMotion ? 0.2 : 0.48,
                delay: shouldReduceMotion ? 0 : 0.34,
                ease: EASE_OUT_EXPO,
              }}
              className="mb-5 flex flex-wrap items-center gap-2.5 text-sm font-medium text-text-secondary sm:mb-6 sm:text-lg"
            >
              <Sparkles className="h-4 w-4 shrink-0 text-accent-purple-text" aria-hidden="true" />
              <span>Focused as</span>
              <span className="relative inline-flex min-h-[2.25rem] min-w-[min(100%,15rem)] items-center overflow-hidden rounded-lg border border-border-subtle bg-bg-card/90 px-3 py-1 font-display text-sm font-semibold text-text-primary shadow-[var(--shadow)] sm:min-w-[17rem] sm:px-3.5 sm:text-base">
                <AnimatePresence mode="wait" initial={false}>
                  <motion.span
                    key={activeRole}
                    initial={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: 12, filter: 'blur(5px)' }
                    }
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={
                      shouldReduceMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -12, filter: 'blur(5px)' }
                    }
                    transition={{ duration: shouldReduceMotion ? 0.12 : 0.3, ease: EASE_OUT_EXPO }}
                    className="inline-block"
                  >
                    {activeRole}
                  </motion.span>
                </AnimatePresence>
              </span>
            </motion.div>

            {/* Supporting Description */}
            <motion.p
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 14, filter: 'blur(4px)' }
              }
              animate={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 1, y: 0, filter: 'blur(0px)' }
              }
              transition={{
                duration: shouldReduceMotion ? 0.2 : 0.52,
                delay: shouldReduceMotion ? 0 : 0.4,
                ease: EASE_OUT_EXPO,
              }}
              className="mb-8 max-w-xl text-base leading-relaxed text-text-secondary sm:mb-9 sm:text-lg"
            >
              {portfolioData.hero.tagline}
            </motion.p>

            {/* Sequential CTA Buttons & Staggered Social Icons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <motion.div
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: shouldReduceMotion ? 0.2 : 0.46,
                  delay: shouldReduceMotion ? 0 : 0.46,
                  ease: EASE_OUT_EXPO,
                }}
              >
                <MagneticButton strength={0.18} maxOffset={6}>
                  <a
                    href={portfolioData.hero.primaryCta.href}
                    className="btn-primary group px-6 py-3 text-sm sm:px-7 sm:py-3.5 sm:text-base"
                  >
                    <span>{portfolioData.hero.primaryCta.label}</span>
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </MagneticButton>
              </motion.div>

              <motion.div
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{
                  duration: shouldReduceMotion ? 0.2 : 0.46,
                  delay: shouldReduceMotion ? 0 : 0.54,
                  ease: EASE_OUT_EXPO,
                }}
              >
                <MagneticButton strength={0.18} maxOffset={6}>
                  <a
                    href={portfolioData.hero.secondaryCta.href}
                    className="btn-secondary group px-6 py-3 text-sm sm:px-7 sm:py-3.5 sm:text-base"
                  >
                    <Mail
                      className="h-4 w-4 text-accent-cyan-text transition-transform duration-200 group-hover:scale-110"
                      aria-hidden="true"
                    />
                    <span>{portfolioData.hero.secondaryCta.label}</span>
                  </a>
                </MagneticButton>
              </motion.div>

              {verifiedSocials.length > 0 && (
                <div className="flex items-center gap-2.5 sm:pl-1">
                  {verifiedSocials.map((social, idx) => (
                    <motion.div
                      key={social.id}
                      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.8, y: 12 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{
                        duration: shouldReduceMotion ? 0.2 : 0.42,
                        delay: shouldReduceMotion ? 0 : 0.6 + idx * 0.08,
                        ease: EASE_OUT_EXPO,
                      }}
                    >
                      <MagneticButton strength={0.22} maxOffset={5}>
                        <a
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${social.label} (opens in a new tab)`}
                          className="group flex h-11 w-11 items-center justify-center rounded-full border border-border-subtle bg-bg-card/85 text-text-secondary shadow-[var(--shadow)] transition-all duration-200 hover:border-accent-cyan/50 hover:text-text-primary hover:shadow-[0_0_20px_-6px_var(--glow-cyan)]"
                        >
                          {social.id === 'github' ? (
                            <Github
                              className="h-4.5 w-4.5 transition-transform duration-200 group-hover:scale-110"
                              aria-hidden="true"
                            />
                          ) : (
                            <Linkedin
                              className="h-4.5 w-4.5 transition-transform duration-200 group-hover:scale-110"
                              aria-hidden="true"
                            />
                          )}
                        </a>
                      </MagneticButton>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Staggered Editorial Focus Strip */}
            <div className="mt-10 grid grid-cols-1 gap-4 border-t border-border-subtle pt-6 sm:mt-11 sm:max-w-lg sm:grid-cols-3 sm:gap-6">
              {pillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.title}
                  initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: shouldReduceMotion ? 0.2 : 0.48,
                    delay: shouldReduceMotion ? 0 : 0.62 + idx * 0.08,
                    ease: EASE_OUT_EXPO,
                  }}
                  className={
                    pillar.border
                      ? 'border-t border-border-subtle pt-3 sm:border-t-0 sm:border-l sm:pt-0 sm:pl-6'
                      : undefined
                  }
                >
                  <p className="font-display text-sm font-semibold text-text-primary sm:text-base">
                    {pillar.title}
                  </p>
                  <p className="text-xs text-text-secondary">
                    {pillar.sub}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN — EDITORIAL PROFILE PORTRAIT (Clip Reveal + Gentle Float + Tilt) */}
          <div className="min-w-0 lg:col-span-5">
            <motion.div
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : {
                      opacity: 0,
                      scale: 0.94,
                      y: 22,
                      clipPath: 'inset(8% 0% 8% 0% round 2rem)',
                    }
              }
              animate={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : {
                      opacity: 1,
                      scale: 1,
                      y: 0,
                      clipPath: 'inset(0% 0% 0% 0% round 2rem)',
                    }
              }
              transition={{
                duration: shouldReduceMotion ? 0.25 : 0.78,
                delay: shouldReduceMotion ? 0 : 0.16,
                ease: EASE_OUT_EXPO,
              }}
              onMouseMove={handlePortraitPointerMove}
              onMouseLeave={handlePortraitPointerLeave}
              className="relative mx-auto w-full max-w-[340px] sm:max-w-[390px] lg:max-w-[430px]"
              style={{ perspective: 1100 }}
            >
              {/* Soft purple and cyan ambient halo behind portrait */}
              <motion.div
                aria-hidden="true"
                style={parallaxEnabled ? { x: glowShiftX, y: glowShiftY } : undefined}
                className="pointer-events-none absolute -inset-4 -z-10 sm:-inset-6"
              >
                <div
                  className="absolute -top-6 -left-6 h-56 w-56 rounded-full opacity-55"
                  style={{
                    background:
                      'radial-gradient(circle, var(--glow) 0%, transparent 70%)',
                  }}
                />
                <div
                  className="absolute -right-6 -bottom-6 h-60 w-60 rounded-full opacity-50"
                  style={{
                    background:
                      'radial-gradient(circle, var(--glow-cyan) 0%, transparent 70%)',
                  }}
                />
              </motion.div>

              {/* Subtle offset decorative architectural border frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-2.5 hidden rounded-[2.25rem] border border-border-subtle sm:block sm:-inset-3"
              />

              {/* Subtle Continuous Floating Wrapper */}
              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [0, -7, 0] }}
                transition={
                  shouldReduceMotion
                    ? undefined
                    : { duration: 5.8, repeat: Infinity, ease: 'easeInOut' }
                }
              >
                {/* Main Gradient-Rimmed Editorial Portrait Frame */}
                <motion.div
                  style={
                    parallaxEnabled
                      ? {
                          rotateX: frameRotateX,
                          rotateY: frameRotateY,
                        }
                      : undefined
                  }
                  className="relative rounded-[1.75rem] bg-gradient-to-br from-accent-purple/75 via-border-strong to-accent-cyan/70 p-[1.5px] shadow-[var(--shadow-elevated)] sm:rounded-[2rem]"
                >
                  <div className="relative overflow-hidden rounded-[calc(1.75rem-1.5px)] bg-[var(--frame-backdrop)] sm:rounded-[calc(2rem-1.5px)]">
                    {/* Subtle top-right editorial label */}
                    <div className="pointer-events-none absolute top-3.5 right-3.5 z-20 rounded-full border border-border-subtle bg-[var(--surface-glass-scrolled)] px-3 py-1 backdrop-blur-md sm:top-4 sm:right-4">
                      <span className="font-mono text-[10px] font-medium tracking-[0.18em] uppercase text-text-secondary">
                        01 // Portfolio
                      </span>
                    </div>

                    {/* Actual Monochrome Portrait — Unedited, Full Head & Face Preserved */}
                    <img
                      src={profilePhoto}
                      alt="Sharib Ansari — Software Developer monochrome studio portrait"
                      width={748}
                      height={1024}
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      className="block aspect-[3/4] w-full object-cover object-top transition-transform duration-700"
                    />

                    {/* Controlled bottom vignette only, leaving face & collar untouched */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 h-32"
                      style={{
                        background:
                          'linear-gradient(to top, var(--portrait-fade-from) 0%, var(--portrait-fade-mid) 58%, transparent 100%)',
                      }}
                    />

                    {/* Docked Glass Identity Caption */}
                    <div className="absolute inset-x-2.5 bottom-2.5 z-20 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-border-subtle bg-[var(--surface-glass-scrolled)] px-3 py-2.5 shadow-[var(--shadow)] backdrop-blur-md sm:inset-x-4 sm:bottom-4 sm:flex-nowrap sm:px-4 sm:py-3">
                      <div className="min-w-0">
                        <p className="truncate font-display text-sm font-semibold text-text-primary">
                          {portfolioData.brand.name}
                        </p>
                        <p className="truncate text-[11px] text-text-secondary sm:text-xs">
                          {portfolioData.hero.portraitCaption}
                        </p>
                      </div>
                      <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-accent-cyan/35 bg-accent-cyan/12 px-2 py-0.5 text-[10px] font-medium text-accent-cyan-text sm:px-2.5 sm:py-1 sm:text-[11px]">
                        <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan" aria-hidden="true" />
                        {portfolioData.hero.portraitLocation}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Subtle Scroll Cue (Desktop) */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0.2 : 0.5,
            delay: shouldReduceMotion ? 0 : 0.72,
            ease: EASE_OUT_EXPO,
          }}
          className="mt-14 hidden justify-center lg:flex"
        >
          <a
            href="#about"
            aria-label="Scroll to About section"
            className="group inline-flex flex-col items-center gap-2 text-xs font-medium tracking-widest uppercase text-text-secondary transition-colors hover:text-text-primary"
          >
            <span>Explore</span>
            <motion.span
              animate={shouldReduceMotion ? undefined : { y: [0, 5, 0] }}
              transition={
                shouldReduceMotion
                  ? undefined
                  : { duration: 1.8, repeat: Infinity, ease: 'easeInOut' }
              }
              className="flex h-8 w-8 items-center justify-center rounded-full border border-border-subtle bg-bg-card/75 shadow-[var(--shadow)] transition-colors group-hover:border-accent-cyan/50"
            >
              <ArrowDown className="h-3.5 w-3.5 text-accent-cyan-text" aria-hidden="true" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
