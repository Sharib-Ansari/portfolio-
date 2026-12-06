import { motion, useReducedMotion } from 'motion/react';
import { Award, Calendar, Cpu, Music2, Trophy } from 'lucide-react';
import { portfolioData, type CertificationAchievementItem } from '../../data/portfolio';
import { EASE_OUT_EXPO, Reveal, StaggerGroup, StaggerItem } from '../motion/Reveal';
import { SectionHeading } from '../ui/SectionHeading';

function getItemIcon(item: CertificationAchievementItem) {
  if (item.featured) {
    return <Trophy className="h-5 w-5 text-amber-300" aria-hidden="true" />;
  }
  if (item.type === 'Boot Camp') {
    return <Cpu className="h-5 w-5 text-accent-cyan" aria-hidden="true" />;
  }
  return <Award className="h-5 w-5 text-accent-purple" aria-hidden="true" />;
}

export function CertificationsAchievements() {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const featuredAchievement = portfolioData.certificationsAndAchievements.find(
    (item) => item.featured,
  );
  const certifications = portfolioData.certificationsAndAchievements.filter(
    (item) => !item.featured,
  );

  return (
    <section
      id="achievements"
      aria-labelledby="achievements-heading"
      className="section-spacing relative border-t border-border-soft bg-bg-secondary/45"
    >
      <div className="container-portfolio">
        <SectionHeading
          id="achievements-heading"
          eyebrow="Milestones & Credentials"
          title="Certifications &"
          highlight="Achievements"
          subtitle="Verified competition wins, technical boot camps, and foundational programming certifications."
        />

        {/* Featured Competition Win Spotlight */}
        {featuredAchievement && (
          <Reveal className="mx-auto mb-7 max-w-5xl">
            <motion.article
              whileHover={shouldReduceMotion ? undefined : { y: -3 }}
              transition={{ duration: 0.28, ease: EASE_OUT_EXPO }}
              className="relative rounded-[1.75rem] bg-gradient-to-r from-amber-400/50 via-accent-purple/45 to-accent-cyan/50 p-[1.5px] shadow-[0_24px_60px_-28px_rgba(251,191,36,0.28)]"
            >
              <div className="relative overflow-hidden rounded-[calc(1.75rem-1.5px)] bg-bg-card p-6 sm:p-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-24 -right-20 h-60 w-60 rounded-full opacity-25"
                  style={{
                    background:
                      'radial-gradient(circle, rgba(251, 191, 36, 0.45) 0%, transparent 70%)',
                  }}
                />

                <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
                  <div className="min-w-0 flex-1">
                    <div className="mb-3 flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/12 px-3.5 py-1 text-xs font-semibold tracking-wider uppercase text-amber-300">
                        <Trophy className="h-3.5 w-3.5" aria-hidden="true" />
                        {featuredAchievement.highlightBadge ?? featuredAchievement.type}
                      </span>

                      {featuredAchievement.projectTitle && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-purple/35 bg-accent-purple/12 px-3 py-1 text-xs font-semibold tracking-wide text-accent-purple">
                          <Music2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Project: {featuredAchievement.projectTitle}
                        </span>
                      )}
                    </div>

                    <h3 className="font-display text-2xl font-bold text-text-primary sm:text-3xl">
                      {featuredAchievement.title}
                    </h3>

                    <p className="mt-1 text-sm font-semibold text-accent-blue sm:text-base">
                      {featuredAchievement.organization}
                    </p>

                    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-text-secondary sm:text-base">
                      {featuredAchievement.description}
                    </p>
                  </div>
                </div>
              </div>
            </motion.article>
          </Reveal>
        )}

        {/* Certifications & Boot Camps Grid */}
        <StaggerGroup className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
          {certifications.map((item) => (
            <StaggerItem key={item.id}>
              <motion.article
                whileHover={shouldReduceMotion ? undefined : { y: -3 }}
                transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                className="surface-card-interactive flex h-full flex-col p-6 sm:p-7"
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-bg-secondary">
                      {getItemIcon(item)}
                    </span>
                    <span className="text-xs font-semibold tracking-wider uppercase text-accent-cyan">
                      {item.type}
                    </span>
                  </div>

                  {item.date && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-bg-secondary px-3 py-1 text-xs font-medium text-text-secondary">
                      <Calendar className="h-3 w-3 text-accent-blue" aria-hidden="true" />
                      {item.date}
                    </span>
                  )}
                </div>

                <h3 className="font-display text-xl font-bold text-text-primary">
                  {item.title}
                </h3>

                <p className="mt-1.5 text-sm font-semibold text-accent-blue">
                  {item.organization}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                  {item.description}
                </p>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
