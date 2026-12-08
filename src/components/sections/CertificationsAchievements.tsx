import { motion, useReducedMotion } from 'motion/react';
import { Award, Calendar, Cpu, Music2, Trophy } from 'lucide-react';
import { portfolioData, type CertificationAchievementItem } from '../../data/portfolio';
import { usePointerFine } from '../../hooks/usePointerFine';
import { Reveal, StaggerGroup, StaggerItem } from '../motion/Reveal';
import { SpotlightOverlay, useSpotlight } from '../motion/Spotlight';
import { EASE_OUT_EXPO, MOTION_DURATION } from '../motion/tokens';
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

function FeaturedAchievementCard({
  item,
  hoverEnabled,
}: {
  item: CertificationAchievementItem;
  hoverEnabled: boolean;
}) {
  const spotlight = useSpotlight<HTMLElement>();

  return (
    <Reveal className="mx-auto mb-7 max-w-5xl">
      <motion.article
        ref={spotlight.ref}
        onPointerMove={spotlight.onPointerMove}
        data-cursor="card"
        whileHover={hoverEnabled ? { y: -3 } : undefined}
        transition={{ duration: MOTION_DURATION.card, ease: EASE_OUT_EXPO }}
        className="group group/spotlight relative rounded-[1.75rem] bg-gradient-to-r from-amber-400/50 via-accent-purple/45 to-accent-cyan/50 p-[1.5px] shadow-[0_24px_60px_-28px_rgba(251,191,36,0.28)] transition-shadow duration-300 hover:shadow-[0_28px_72px_-24px_rgba(251,191,36,0.38)]"
      >
        <div className="relative overflow-hidden rounded-[calc(1.75rem-1.5px)] bg-bg-card p-6 sm:p-8">
          <SpotlightOverlay variant="gold" size={440} alpha={0.14} />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-20 h-60 w-60 rounded-full opacity-25 transition-opacity duration-500 group-hover:opacity-45"
            style={{
              background:
                'radial-gradient(circle, rgba(251, 191, 36, 0.45) 0%, transparent 70%)',
            }}
          />

          <div className="relative z-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0 flex-1">
              <div className="mb-3 flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/12 px-3.5 py-1 text-xs font-semibold tracking-wider uppercase text-amber-300 transition-colors duration-200 group-hover:border-amber-300/65">
                  <Trophy
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6 motion-reduce:group-hover:scale-100 motion-reduce:group-hover:rotate-0"
                    aria-hidden="true"
                  />
                  {item.highlightBadge ?? item.type}
                </span>

                {item.projectTitle && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-purple/35 bg-accent-purple/12 px-3 py-1 text-xs font-semibold tracking-wide text-violet-300 transition-colors duration-200 group-hover:border-accent-purple/60">
                    <Music2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Project: {item.projectTitle}
                  </span>
                )}
              </div>

              <h3 className="font-display text-2xl font-bold text-text-primary sm:text-3xl">
                {item.title}
              </h3>

              <p className="mt-1 text-sm font-semibold text-accent-blue sm:text-base">
                {item.organization}
              </p>

              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-text-secondary sm:text-base">
                {item.description}
              </p>
            </div>
          </div>
        </div>
      </motion.article>
    </Reveal>
  );
}

function CredentialCard({
  item,
  hoverEnabled,
}: {
  item: CertificationAchievementItem;
  hoverEnabled: boolean;
}) {
  const spotlight = useSpotlight<HTMLElement>();
  const isBootCamp = item.type === 'Boot Camp';

  return (
    <motion.article
      ref={spotlight.ref}
      onPointerMove={spotlight.onPointerMove}
      data-cursor="card"
      whileHover={hoverEnabled ? { y: -3 } : undefined}
      transition={{ duration: MOTION_DURATION.card, ease: EASE_OUT_EXPO }}
      className="surface-card-interactive group group/spotlight relative flex h-full flex-col overflow-hidden p-6 sm:p-7"
    >
      <SpotlightOverlay
        variant={isBootCamp ? 'cyan' : 'purple'}
        size={340}
        alpha={0.13}
      />

      <div className="relative z-10 flex h-full flex-col">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-3">
            <span
              className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/12 bg-bg-secondary transition-all duration-200 group-hover:scale-105 motion-reduce:group-hover:scale-100 ${
                isBootCamp
                  ? 'group-hover:border-accent-cyan/50 group-hover:shadow-[0_0_18px_-6px_rgba(34,211,238,0.45)]'
                  : 'group-hover:border-accent-purple/50 group-hover:shadow-[0_0_18px_-6px_rgba(139,92,246,0.45)]'
              }`}
            >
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
      </div>
    </motion.article>
  );
}

export function CertificationsAchievements() {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const isPointerFine = usePointerFine();
  const hoverEnabled = isPointerFine && !shouldReduceMotion;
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
          <FeaturedAchievementCard
            item={featuredAchievement}
            hoverEnabled={hoverEnabled}
          />
        )}

        {/* Certifications & Boot Camps Grid */}
        <StaggerGroup className="mx-auto grid max-w-5xl grid-cols-1 gap-6 md:grid-cols-2">
          {certifications.map((item) => (
            <StaggerItem key={item.id}>
              <CredentialCard
                item={item}
                hoverEnabled={hoverEnabled}
              />
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
