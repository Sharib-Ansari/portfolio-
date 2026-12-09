import { motion, useReducedMotion } from 'motion/react';
import { Languages as LanguagesIcon } from 'lucide-react';
import { portfolioData, type LanguageItem } from '../../data/portfolio';
import { usePointerFine } from '../../hooks/usePointerFine';
import { Reveal, StaggerGroup, StaggerItem } from '../motion/Reveal';
import { SpotlightOverlay, useSpotlight } from '../motion/Spotlight';
import { EASE_OUT_EXPO, MOTION_DURATION } from '../motion/tokens';

function LanguageCard({
  lang,
  hoverEnabled,
}: {
  lang: LanguageItem;
  hoverEnabled: boolean;
}) {
  const isNative = lang.proficiency === 'Native';
  const spotlight = useSpotlight<HTMLDivElement>();

  return (
    <motion.div
      ref={spotlight.ref}
      onPointerMove={spotlight.onPointerMove}
      data-cursor="card"
      whileHover={hoverEnabled ? { y: -3 } : undefined}
      transition={{ duration: MOTION_DURATION.button, ease: EASE_OUT_EXPO }}
      className="surface-card-interactive group/spotlight relative flex items-center justify-between gap-3 overflow-hidden px-5 py-4 sm:px-6 sm:py-5"
    >
      <SpotlightOverlay variant={isNative ? 'cyan' : 'purple'} size={240} alpha={0.11} />
      <span className="relative z-10 font-display text-lg font-semibold text-text-primary">
        {lang.name}
      </span>
      <span
        className={`relative z-10 rounded-full border px-3 py-1 text-xs font-semibold ${
          isNative
            ? 'border-accent-cyan/35 bg-accent-cyan/12 text-accent-cyan-text'
            : 'border-border-subtle bg-[var(--pill-bg)] text-text-secondary'
        }`}
      >
        {lang.proficiency}
      </span>
    </motion.div>
  );
}

export function Languages() {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const isPointerFine = usePointerFine();
  const hoverEnabled = isPointerFine && !shouldReduceMotion;

  return (
    <section
      id="languages"
      aria-labelledby="languages-heading"
      className="relative overflow-x-clip py-16 md:py-20"
    >
      <div className="container-portfolio">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <Reveal variant="left">
              <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-card/85 px-3.5 py-1 text-xs font-medium tracking-widest uppercase text-accent-cyan-text shadow-[var(--shadow)]">
                <LanguagesIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Communication</span>
              </div>
              <h2
                id="languages-heading"
                className="font-display text-2xl font-bold tracking-tight text-text-primary sm:text-3xl"
              >
                Spoken <span className="text-gradient">Languages</span>
              </h2>
            </Reveal>

            <Reveal variant="right" delay={0.08}>
              <p className="text-sm text-text-secondary">
                Languages used in everyday collaboration and academic communication.
              </p>
            </Reveal>
          </div>

          <StaggerGroup staggerDelay={0.09} className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {portfolioData.languages.map((lang) => (
              <StaggerItem key={lang.id} variant="scale">
                <LanguageCard lang={lang} hoverEnabled={hoverEnabled} />
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
