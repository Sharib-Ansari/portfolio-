import { Languages as LanguagesIcon } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { Reveal, StaggerGroup, StaggerItem } from '../motion/Reveal';

export function Languages() {
  return (
    <section
      id="languages"
      aria-labelledby="languages-heading"
      className="relative py-16 md:py-20"
    >
      <div className="container-portfolio">
        <div className="mx-auto max-w-5xl">
          <Reveal className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-card/80 px-3.5 py-1 text-xs font-medium tracking-widest uppercase text-accent-cyan">
                <LanguagesIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Communication</span>
              </div>
              <h2
                id="languages-heading"
                className="font-display text-2xl font-bold tracking-tight text-text-primary sm:text-3xl"
              >
                Spoken <span className="text-gradient">Languages</span>
              </h2>
            </div>

            <p className="text-sm text-text-secondary">
              Languages used in everyday collaboration and academic communication.
            </p>
          </Reveal>

          <StaggerGroup className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {portfolioData.languages.map((lang) => {
              const isNative = lang.proficiency === 'Native';
              return (
                <StaggerItem key={lang.id}>
                  <div className="surface-card-interactive flex items-center justify-between gap-3 px-5 py-4 sm:px-6 sm:py-5">
                    <span className="font-display text-lg font-semibold text-text-primary">
                      {lang.name}
                    </span>
                    <span
                      className={`rounded-full border px-3 py-1 text-xs font-semibold ${
                        isNative
                          ? 'border-accent-cyan/35 bg-accent-cyan/12 text-accent-cyan'
                          : 'border-white/12 bg-white/[0.04] text-text-secondary'
                      }`}
                    >
                      {lang.proficiency}
                    </span>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
