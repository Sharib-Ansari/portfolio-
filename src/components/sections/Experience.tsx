import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { usePointerFine } from '../../hooks/usePointerFine';
import { Reveal, StaggerGroup, StaggerItem } from '../motion/Reveal';
import { SpotlightOverlay, useSpotlight } from '../motion/Spotlight';
import { EASE_OUT_EXPO, MOTION_DURATION } from '../motion/tokens';
import { SectionHeading } from '../ui/SectionHeading';

export function Experience() {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const isPointerFine = usePointerFine();
  const hoverEnabled = isPointerFine && !shouldReduceMotion;

  const { internship } = portfolioData;
  const timelineRef = useRef<HTMLDivElement>(null);
  const spotlight = useSpotlight<HTMLElement>();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 82%', 'end 65%'],
  });
  const smoothLineProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
  });

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="section-spacing relative border-t border-border-soft bg-bg-secondary/45"
    >
      <div className="container-portfolio">
        <SectionHeading
          id="experience-heading"
          eyebrow="Practical Training"
          title="Internship"
          highlight="Experience"
          subtitle="Structured academic training focused on algorithmic problem-solving, core web scripting, and foundational engineering concepts."
        />

        <div className="mx-auto max-w-4xl">
          <div ref={timelineRef} className="relative pl-6 sm:pl-10">
            {/* Background Track Rail */}
            <div
              aria-hidden="true"
              className="absolute top-3 bottom-3 left-[7px] w-[2px] bg-border-subtle sm:left-[11px]"
            />

            {/* Scroll-Progress Animated Vertical Timeline Line */}
            <motion.div
              aria-hidden="true"
              style={
                shouldReduceMotion
                  ? undefined
                  : { scaleY: smoothLineProgress }
              }
              className="absolute top-3 bottom-3 left-[7px] w-[2px] origin-top bg-gradient-to-b from-accent-purple via-accent-blue to-accent-cyan sm:left-[11px]"
            />

            {/* Animated Timeline Node Marker */}
            <motion.div
              aria-hidden="true"
              initial={shouldReduceMotion ? { opacity: 0 } : { scale: 0, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: shouldReduceMotion ? 0.16 : 0.45, ease: EASE_OUT_EXPO }}
              className="absolute top-7 left-0 flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent-cyan bg-bg-primary shadow-[0_0_16px_var(--glow-cyan)] sm:left-[2px] sm:h-5 sm:w-5"
            >
              {!shouldReduceMotion && (
                <span className="absolute inset-0 animate-ping rounded-full bg-accent-cyan/45" />
              )}
              <span className="relative h-1.5 w-1.5 rounded-full bg-accent-cyan" />
            </motion.div>

            {/* Sliding Card Entrance */}
            <Reveal variant="right" delay={0.1}>
              <motion.article
                ref={spotlight.ref}
                onPointerMove={spotlight.onPointerMove}
                data-cursor="card"
                whileHover={hoverEnabled ? { y: -3 } : undefined}
                transition={{ duration: MOTION_DURATION.card, ease: EASE_OUT_EXPO }}
                className="surface-card-interactive group group/spotlight relative overflow-hidden p-6 sm:p-8"
              >
                <SpotlightOverlay variant="purple" size={380} alpha={0.12} />

                {/* Subtle gradient corner illumination */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full opacity-25 transition-opacity duration-300 group-hover:opacity-45"
                  style={{
                    background:
                      'radial-gradient(circle, var(--glow) 0%, transparent 70%)',
                  }}
                />

                <div className="relative z-10">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-accent-purple/35 bg-accent-purple/12 px-3.5 py-1 text-xs font-semibold tracking-wider uppercase text-accent-purple-text">
                      <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                      {internship.typeLabel}
                    </span>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border-subtle bg-[var(--chip-bg)] px-3.5 py-1 text-xs font-medium text-text-secondary">
                      <Calendar className="h-3.5 w-3.5 text-accent-cyan-text" aria-hidden="true" />
                      {internship.duration}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-text-primary sm:text-3xl">
                    {internship.role}
                  </h3>

                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-text-secondary sm:text-base">
                    <span className="font-semibold text-accent-blue-text">
                      {internship.organization}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-text-muted" aria-hidden="true" />
                      {internship.location}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-text-secondary sm:text-base">
                    {internship.summary}
                  </p>

                  <div className="mt-6 border-t border-border-subtle pt-5">
                    <p className="mb-3 text-xs font-semibold tracking-wider uppercase text-text-muted">
                      Structured Training Areas Covered
                    </p>
                    <StaggerGroup staggerDelay={0.07} className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {internship.activities.map((activity) => (
                        <StaggerItem key={activity} variant="scale">
                          <div className="flex items-center gap-2.5 rounded-xl border border-border-soft bg-[var(--chip-bg)] px-3.5 py-2.5 text-sm font-medium text-text-primary transition-colors duration-200 hover:border-accent-cyan/35">
                            <CheckCircle2
                              className="h-4 w-4 shrink-0 text-accent-cyan-text"
                              aria-hidden="true"
                            />
                            <span>{activity}</span>
                          </div>
                        </StaggerItem>
                      ))}
                    </StaggerGroup>
                  </div>
                </div>
              </motion.article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
