import { motion, useReducedMotion } from 'motion/react';
import { Briefcase, Calendar, CheckCircle2, MapPin } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { EASE_OUT_EXPO, Reveal } from '../motion/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

export function Experience() {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const { internship } = portfolioData;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="section-spacing relative border-t border-border-soft bg-bg-secondary/40"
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
          <div className="relative pl-6 sm:pl-10">
            {/* Animated Vertical Timeline Rail */}
            <motion.div
              aria-hidden="true"
              initial={shouldReduceMotion ? { opacity: 0 } : { scaleY: 0 }}
              whileInView={shouldReduceMotion ? { opacity: 1 } : { scaleY: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: shouldReduceMotion ? 0.2 : 0.7, ease: EASE_OUT_EXPO }}
              className="absolute top-3 bottom-3 left-[7px] w-[2px] origin-top bg-gradient-to-b from-accent-purple via-accent-blue to-accent-cyan/30 sm:left-[11px]"
            />

            {/* Timeline Node Marker */}
            <div
              aria-hidden="true"
              className="absolute top-7 left-0 flex h-4 w-4 items-center justify-center rounded-full border-2 border-accent-cyan bg-bg-primary shadow-[0_0_16px_rgba(34,211,238,0.65)] sm:left-[3px] sm:h-5 sm:w-5"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan" />
            </div>

            <Reveal delay={0.08}>
              <article className="surface-card-interactive relative overflow-hidden p-6 sm:p-8">
                {/* Subtle gradient corner illumination */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full opacity-25"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(139, 92, 246, 0.45) 0%, transparent 70%)',
                  }}
                />

                <div className="relative z-10">
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-2 rounded-full border border-accent-purple/35 bg-accent-purple/12 px-3.5 py-1 text-xs font-semibold tracking-wider uppercase text-accent-purple">
                      <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                      {internship.typeLabel}
                    </span>

                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-bg-secondary/90 px-3.5 py-1 text-xs font-medium text-text-secondary">
                      <Calendar className="h-3.5 w-3.5 text-accent-cyan" aria-hidden="true" />
                      {internship.duration}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-text-primary sm:text-3xl">
                    {internship.role}
                  </h3>

                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-text-secondary sm:text-base">
                    <span className="font-semibold text-accent-blue">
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

                  <div className="mt-6 border-t border-white/10 pt-5">
                    <p className="mb-3 text-xs font-semibold tracking-wider uppercase text-text-muted">
                      Structured Training Areas Covered
                    </p>
                    <ul className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {internship.activities.map((activity) => (
                        <li
                          key={activity}
                          className="flex items-center gap-2.5 rounded-xl border border-white/8 bg-bg-secondary/75 px-3.5 py-2.5 text-sm font-medium text-text-primary"
                        >
                          <CheckCircle2
                            className="h-4 w-4 shrink-0 text-accent-cyan"
                            aria-hidden="true"
                          />
                          <span>{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
