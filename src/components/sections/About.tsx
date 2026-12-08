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
      return <Layers className="h-5 w-5 text-accent-purple" aria-hidden="true" />;
    case 'server':
      return <Server className="h-5 w-5 text-accent-cyan" aria-hidden="true" />;
    case 'code':
      return <Code2 className="h-5 w-5 text-accent-blue" aria-hidden="true" />;
    case 'cpu':
      return <Cpu className="h-5 w-5 text-accent-purple" aria-hidden="true" />;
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
      whileHover={hoverEnabled ? { y: -3 } : undefined}
      transition={{ duration: MOTION_DURATION.card, ease: EASE_OUT_EXPO }}
      className="surface-card-interactive group group/spotlight relative flex h-full flex-col justify-between overflow-hidden p-6"
    >
      <SpotlightOverlay variant="prism" size={280} alpha={0.11} />
      <div className="relative z-10">
        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-bg-secondary transition-all duration-300 group-hover:scale-105 group-hover:border-accent-purple/40 group-hover:shadow-[0_0_18px_-6px_rgba(139,92,246,0.45)]">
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
    <section id="about" aria-labelledby="about-heading" className="section-spacing relative">
      <div className="container-portfolio">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* LEFT COLUMN — PERSONAL INTRODUCTION & CAREER OBJECTIVE */}
          <div className="min-w-0 lg:col-span-6">
            <SectionHeading
              id="about-heading"
              eyebrow={portfolioData.about.eyebrow}
              title="Building Foundations For"
              highlight="Real-World Software"
              align="left"
              className="mb-8 md:mb-8"
            />

            <Reveal delay={0.08} className="space-y-5">
              {portfolioData.about.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-base leading-relaxed text-text-secondary md:text-[1.0625rem]"
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>

            {/* Career Objective Editorial Card */}
            <Reveal delay={0.14} className="mt-8">
              <div className="surface-card relative overflow-hidden border-l-4 border-l-accent-cyan p-6 sm:p-7">
                <div className="mb-2.5 flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent-cyan/30 bg-accent-cyan/10">
                    <Target className="h-4 w-4 text-accent-cyan" aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-sm font-semibold tracking-wider uppercase text-accent-cyan">
                    Career Objective
                  </h3>
                </div>
                <p className="font-jakarta text-base leading-relaxed font-medium text-text-primary">
                  {portfolioData.about.careerObjective}
                </p>
              </div>
            </Reveal>

            {/* Factual Snapshot Row */}
            <Reveal delay={0.18} className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="surface-card flex items-center gap-4 p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-purple/30 bg-accent-purple/12">
                  <GraduationCap className="h-5 w-5 text-accent-purple" aria-hidden="true" />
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

              <div className="surface-card flex items-center gap-4 p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-accent-blue/30 bg-accent-blue/12">
                  <FolderGit2 className="h-5 w-5 text-accent-blue" aria-hidden="true" />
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
            </Reveal>
          </div>

          {/* RIGHT COLUMN — DEVELOPMENT INTERESTS & ACADEMIC PROFILE */}
          <div className="min-w-0 lg:col-span-6">
            <Reveal delay={0.1} className="mb-5">
              <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-bg-secondary/75 px-5 py-4">
                <div className="min-w-0">
                  <p className="text-xs font-medium tracking-widest uppercase text-accent-blue">
                    Headline Profile
                  </p>
                  <p className="mt-0.5 font-display text-sm font-semibold text-text-primary sm:text-base">
                    {portfolioData.brand.headline}
                  </p>
                </div>
                <span className="hidden shrink-0 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-text-secondary sm:inline-block">
                  Entry-Level
                </span>
              </div>
            </Reveal>

            <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {portfolioData.about.interests.map((interest) => (
                <StaggerItem key={interest.id}>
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
