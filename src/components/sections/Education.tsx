import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { portfolioData, type EducationItem } from '../../data/portfolio';
import { usePointerFine } from '../../hooks/usePointerFine';
import { StaggerGroup, StaggerItem } from '../motion/Reveal';
import { SpotlightOverlay, useSpotlight } from '../motion/Spotlight';
import { EASE_OUT_EXPO, MOTION_DURATION } from '../motion/tokens';
import { SectionHeading } from '../ui/SectionHeading';

function EducationCard({
  edu,
  hoverEnabled,
  shouldReduceMotion,
}: {
  edu: EducationItem;
  hoverEnabled: boolean;
  shouldReduceMotion: boolean;
}) {
  const isPursuing = edu.status === 'Pursuing';
  const spotlight = useSpotlight<HTMLElement>();

  return (
    <StaggerItem variant="right" className="relative">
      {/* Timeline Node Marker */}
      <motion.span
        aria-hidden="true"
        initial={shouldReduceMotion ? { opacity: 0 } : { scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: shouldReduceMotion ? 0.16 : 0.42, ease: EASE_OUT_EXPO }}
        className={`absolute top-6 -left-6 flex h-4 w-4 items-center justify-center rounded-full border-2 bg-bg-primary sm:-left-[38px] sm:h-5 sm:w-5 ${
          isPursuing
            ? 'border-accent-cyan shadow-[0_0_16px_var(--glow-cyan)]'
            : 'border-accent-purple/75 shadow-[0_0_10px_var(--glow)]'
        }`}
      >
        {isPursuing && !shouldReduceMotion && (
          <span className="absolute inset-0 animate-ping rounded-full bg-accent-cyan/45" />
        )}
        <span
          className={`relative h-1.5 w-1.5 rounded-full ${
            isPursuing ? 'bg-accent-cyan' : 'bg-accent-purple'
          }`}
        />
      </motion.span>

      <motion.article
        ref={spotlight.ref}
        onPointerMove={spotlight.onPointerMove}
        data-cursor="card"
        whileHover={hoverEnabled ? { x: 4 } : undefined}
        transition={{ duration: MOTION_DURATION.button, ease: EASE_OUT_EXPO }}
        className={`surface-card-interactive group group/spotlight relative overflow-hidden p-6 sm:p-7 ${
          isPursuing ? 'border-accent-cyan/35' : ''
        }`}
      >
        <SpotlightOverlay
          variant={isPursuing ? 'cyan' : 'purple'}
          size={320}
          alpha={0.11}
        />

        <div className="relative z-10 flex flex-wrap items-start justify-between gap-3">
          <div className="flex items-start gap-3.5">
            <span
              className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105 motion-reduce:group-hover:scale-100 ${
                isPursuing
                  ? 'border-accent-cyan/35 bg-accent-cyan/12 text-accent-cyan-text'
                  : 'border-accent-purple/30 bg-accent-purple/10 text-accent-purple-text'
              }`}
            >
              <GraduationCap className="h-5 w-5" aria-hidden="true" />
            </span>

            <div>
              <h3 className="font-display text-lg font-bold text-text-primary sm:text-xl">
                {edu.qualification}
              </h3>
              <p className="mt-0.5 text-sm font-semibold text-accent-blue-text sm:text-base">
                {edu.institution}
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-text-secondary sm:text-sm">
                <MapPin className="h-3.5 w-3.5 text-text-muted" aria-hidden="true" />
                <span>{edu.affiliationOrLocation}</span>
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-[var(--chip-bg)] px-3 py-1 text-xs font-medium text-text-secondary">
              <Calendar className="h-3 w-3 text-accent-blue-text" aria-hidden="true" />
              {edu.duration}
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
                isPursuing
                  ? 'border-accent-cyan/35 bg-accent-cyan/12 text-accent-cyan-text'
                  : 'border-border-subtle bg-[var(--pill-bg)] text-text-secondary'
              }`}
            >
              {isPursuing && (
                <span
                  className="h-1.5 w-1.5 rounded-full bg-accent-cyan"
                  aria-hidden="true"
                />
              )}
              {edu.status}
            </span>
          </div>
        </div>
      </motion.article>
    </StaggerItem>
  );
}

export function Education() {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const isPointerFine = usePointerFine();
  const hoverEnabled = isPointerFine && !shouldReduceMotion;
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 82%', 'end 68%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 26,
  });

  return (
    <section id="education" aria-labelledby="education-heading" className="section-spacing relative">
      <div className="container-portfolio">
        <SectionHeading
          id="education-heading"
          eyebrow="Academic Background"
          title="Education"
          highlight="Timeline"
          subtitle="Academic progression from foundational science studies to postgraduate computer applications."
        />

        <div className="mx-auto max-w-4xl">
          <div ref={timelineRef} className="relative pl-6 sm:pl-10">
            {/* Base Timeline Track */}
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-[7px] w-[2px] bg-border-subtle sm:left-[11px]"
            />

            {/* Scroll-Progress Animated Timeline Line */}
            <motion.div
              aria-hidden="true"
              style={
                shouldReduceMotion
                  ? undefined
                  : { scaleY: smoothProgress }
              }
              className="absolute top-3 bottom-3 left-[7px] w-[2px] origin-top bg-gradient-to-b from-accent-cyan via-accent-purple/80 to-accent-blue/35 sm:left-[11px]"
            />

            <StaggerGroup staggerDelay={0.12} className="space-y-6">
              {portfolioData.education.map((edu) => (
                <EducationCard
                  key={edu.id}
                  edu={edu}
                  hoverEnabled={hoverEnabled}
                  shouldReduceMotion={shouldReduceMotion}
                />
              ))}
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
