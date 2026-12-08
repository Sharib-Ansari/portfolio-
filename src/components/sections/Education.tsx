import { motion, useReducedMotion } from 'motion/react';
import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { usePointerFine } from '../../hooks/usePointerFine';
import { EASE_OUT_EXPO, StaggerGroup, StaggerItem } from '../motion/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function Education() {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const isPointerFine = usePointerFine();
  const hoverEnabled = isPointerFine && !shouldReduceMotion;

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
          <div className="relative pl-6 sm:pl-10">
            {/* Scroll-Triggered Timeline Line Draw-in */}
            <motion.div
              aria-hidden="true"
              initial={shouldReduceMotion ? { opacity: 0 } : { scaleY: 0 }}
              whileInView={shouldReduceMotion ? { opacity: 1 } : { scaleY: 1 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: shouldReduceMotion ? 0.2 : 0.85, ease: EASE_OUT_EXPO }}
              className="absolute top-3 bottom-3 left-[7px] w-[2px] origin-top bg-gradient-to-b from-accent-cyan via-accent-purple/75 to-white/15 sm:left-[11px]"
            />

            <StaggerGroup className="space-y-6">
              {portfolioData.education.map((edu) => {
                const isPursuing = edu.status === 'Pursuing';

                return (
                  <StaggerItem key={edu.id} className="relative">
                    {/* Timeline Node Marker */}
                    <span
                      aria-hidden="true"
                      className={`absolute top-6 -left-6 flex h-4 w-4 items-center justify-center rounded-full border-2 bg-bg-primary sm:-left-[38px] sm:h-5 sm:w-5 ${
                        isPursuing
                          ? 'border-accent-cyan shadow-[0_0_16px_rgba(34,211,238,0.75)]'
                          : 'border-accent-purple/70 shadow-[0_0_10px_rgba(139,92,246,0.35)]'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isPursuing ? 'bg-accent-cyan' : 'bg-accent-purple'
                        }`}
                      />
                    </span>

                    <motion.article
                      whileHover={hoverEnabled ? { x: 4 } : undefined}
                      transition={{ duration: 0.22, ease: EASE_OUT_EXPO }}
                      className={`surface-card-interactive p-6 sm:p-7 ${
                        isPursuing ? 'border-accent-cyan/30' : ''
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="flex items-start gap-3.5">
                          <span
                            className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${
                              isPursuing
                                ? 'border-accent-cyan/35 bg-accent-cyan/12 text-accent-cyan'
                                : 'border-accent-purple/30 bg-accent-purple/10 text-accent-purple'
                            }`}
                          >
                            <GraduationCap className="h-5 w-5" aria-hidden="true" />
                          </span>

                          <div>
                            <h3 className="font-display text-lg font-bold text-text-primary sm:text-xl">
                              {edu.qualification}
                            </h3>
                            <p className="mt-0.5 text-sm font-semibold text-accent-blue sm:text-base">
                              {edu.institution}
                            </p>
                            <p className="mt-1 inline-flex items-center gap-1.5 text-xs text-text-secondary sm:text-sm">
                              <MapPin className="h-3.5 w-3.5 text-text-muted" aria-hidden="true" />
                              <span>{edu.affiliationOrLocation}</span>
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-bg-secondary px-3 py-1 text-xs font-medium text-text-secondary">
                            <Calendar className="h-3 w-3 text-accent-blue" aria-hidden="true" />
                            {edu.duration}
                          </span>
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
                              isPursuing
                                ? 'border-accent-cyan/35 bg-accent-cyan/12 text-accent-cyan'
                                : 'border-white/10 bg-white/[0.04] text-text-secondary'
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
              })}
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
