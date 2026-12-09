import { motion, useReducedMotion } from 'motion/react';
import { Code2, Cpu, FolderGit2, GraduationCap, Layers, Server, Target } from 'lucide-react';
import { portfolioData, type DevelopmentInterest } from '../../data/portfolio';
import { usePointerFine } from '../../hooks/usePointerFine';
import { Reveal, StaggerGroup, StaggerItem } from '../motion/Reveal';
import { SpotlightOverlay, useSpotlight } from '../motion/Spotlight';
import { EASE_OUT_EXPO, MOTION_DURATION } from '../motion/tokens';
import { SectionHeading } from '../ui/SectionHeading';

function renderInterestIcon(icon: DevelopmentInterest['icon']) {
  switch (icon) {
    case 'layers':
      return <Layers className="h-5 w-5 text-accent-purple-text" aria-hidden="true" />;
    case 'server':
      return <Server className="h-5 w-5 text-accent-cyan-text" aria-hidden="true" />;
    case 'code':
      return <Code2 className="h-5 w-5 text-accent-blue-text" aria-hidden="true" />;
    case 'cpu':
      return <Cpu className="h-5 w-5 text-accent-purple-text" aria-hidden="true" />;
  }
}

function InterestCard({
  interest,
  hoverEnabled,
}: {
  interest: DevelopmentInterest;
  hoverEnabled: boolean;
}) {
  const spotlight = useSpotlight<HTMLDivElement>();

  return (
    <motion.div
      ref={spotlight.ref}
      onPointerMove={spotlight.onPointerMove}
      data-cursor="card"
      whileHover={hoverEnabled ? { y: -4 } : undefined}
      transition={{ duration: MOTION_DURATION.card, ease: EASE_OUT_EXPO }}
      className="surface-card-interactive group group/spotlight relative flex h-full flex-col justify-between overflow-hidden p-6"
    >
      <SpotlightOverlay variant="prism" size={280} alpha={0.12} />
      <div className="relative z-10">
        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-border-subtle bg-[var(--chip-bg)] transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 group-hover:border-accent-purple/45 group-hover:shadow-[0_0_18px_-6px_var(--glow)] motion-reduce:group-hover:scale-100 motion-reduce:group-hover:rotate-0">
          {renderInterestIcon(interest.icon)}
        </div>
        <h3 className="font-display mb-2 text-lg font-semibold text-text-primary">
          {interest.title}
        </h3>
        <p className="text-sm leading-relaxed text-text-secondary">
          {interest.description}
        </p>
      </div>
    </motion.div>
  );
}

export function About() {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const isPointerFine = usePointerFine();
  const hoverEnabled = isPointerFine && !shouldReduceMotion;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-spacing relative overflow-x-clip"
    >
      <div className="container-portfolio">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* LEFT COLUMN — PERSONAL INTRODUCTION (Slide Left + Career Objective Scale) */}
          <div className="min-w-0 lg:col-span-6">
            <SectionHeading
              id="about-heading"
              eyebrow={portfolioData.about.eyebrow}
              title="Building Foundations For"
              highlight="Real-World Software"
              align="left"
              className="mb-8 md:mb-8"
            />

            <StaggerGroup staggerDelay={0.12} className="space-y-5">
              {portfolioData.about.paragraphs.map((paragraph, index) => (
                <StaggerItem key={index} variant="left">
                  <p className="text-base leading-relaxed text-text-secondary md:text-[1.0625rem]">
                    {paragraph}
                  </p>
                </StaggerItem>
              ))}
            </StaggerGroup>

            {/* Career Objective Editorial Card (Controlled Scale + Blur Reveal) */}
            <Reveal variant="scale" delay={0.14} className="mt-8">
              <div className="surface-card group relative overflow-hidden border-l-4 border-l-accent-cyan p-6 sm:p-7">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-16 h-40 w-40 rounded-full opacity-20 transition-opacity duration-300 group-hover:opacity-40"
                  style={{
                    background: 'radial-gradient(circle, var(--glow-cyan) 0%, transparent 70%)',
                  }}
                />
                <div className="relative z-10 mb-2.5 flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent-cyan/30 bg-accent-cyan/12">
                    <Target className="h-4 w-4 text-accent-cyan-text" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-sm font-semibold tracking-wider uppercase text-accent-cyan-text">
                    Career Objective
                  </h3>
                </div>
                <p className="relative z-10 font-jakarta text-base leading-relaxed font-medium text-text-primary">
                  {portfolioData.about.careerObjective}
                </p>
              </div>
            </Reveal>

            {/* Factual Snapshot Row */}
            <StaggerGroup
              staggerDelay={0.1}
              className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2"
            >
              <StaggerItem variant="up">
                <div className="surface-card flex items-center gap-4 p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-purple/30 bg-accent-purple/12">
                    <GraduationCap className="h-5 w-5 text-accent-purple-text" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-semibold text-text-primary">
                      MCA Candidate
                    </p>
                    <p className="truncate text-xs text-text-secondary">
                      COER University · Pursuing
                    </p>
                  </div>
                </div>
              </StaggerItem>

              <StaggerItem variant="up">
                <div className="surface-card flex items-center gap-4 p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-blue/30 bg-accent-blue/12">
                    <FolderGit2 className="h-5 w-5 text-accent-blue-text" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-sm font-semibold text-text-primary">
                      {portfolioData.about.featuredProjectCount.value}{' '}
                      {portfolioData.about.featuredProjectCount.label}
                    </p>
                    <p className="truncate text-xs text-text-secondary">
                      Deployed Web Applications
                    </p>
                  </div>
                </div>
              </StaggerItem>
            </StaggerGroup>
          </div>

          {/* RIGHT COLUMN — DEVELOPMENT INTERESTS (Slide Right + Sequential Blur/Scale Cards) */}
          <div className="min-w-0 lg:col-span-6">
            <Reveal variant="right" delay={0.1} className="mb-5">
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-border-subtle bg-bg-secondary/80 px-5 py-4 shadow-[var(--shadow)]">
                <div className="min-w-0">
                  <p className="text-xs font-medium tracking-widest uppercase text-accent-blue-text">
                    Headline Profile
                  </p>
                  <p className="mt-0.5 font-display text-sm font-semibold text-text-primary sm:text-base">
                    {portfolioData.brand.headline}
                  </p>
                </div>
                <span className="hidden shrink-0 rounded-full border border-border-subtle bg-[var(--pill-bg)] px-3 py-1 text-xs font-medium text-text-secondary sm:inline-block">
                  Entry-Level
                </span>
              </div>
            </Reveal>

            <StaggerGroup staggerDelay={0.09} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {portfolioData.about.interests.map((interest) => (
                <StaggerItem key={interest.id} variant="blur">
                  <InterestCard
                    interest={interest}
                    hoverEnabled={hoverEnabled}
                  />
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>
        </div>
      </div>
    </section>
  );
}
