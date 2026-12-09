import { motion, useReducedMotion } from 'motion/react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { MagneticButton } from '../motion/MagneticButton';
import { Reveal, StaggerGroup, StaggerItem } from '../motion/Reveal';
import { EASE_OUT_EXPO, MOTION_DURATION } from '../motion/tokens';

export function Footer() {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border-soft bg-bg-primary/90 pt-12 pb-18 sm:py-12">
      <div className="container-portfolio">
        <Reveal variant="up">
          <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
            {/* Brand & Tagline */}
            <div className="max-w-md">
              <motion.a
                href="#home"
                whileHover={shouldReduceMotion ? undefined : { scale: 1.02 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.98 }}
                transition={{ duration: MOTION_DURATION.hover, ease: EASE_OUT_EXPO }}
                className="group inline-flex items-center gap-3 rounded-xl focus-visible:outline-none"
              >
                <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle bg-gradient-to-br from-accent-purple/22 via-bg-card to-accent-cyan/20 transition-all duration-300 group-hover:border-accent-cyan/50 group-hover:shadow-[0_0_20px_-6px_var(--glow-cyan)]">
                  <span className="font-display text-sm font-bold tracking-tight text-text-primary transition-transform duration-200 group-hover:scale-105">
                    {portfolioData.brand.initials}
                  </span>
                  <span
                    aria-hidden="true"
                    className="absolute right-1.5 bottom-1.5 h-1.5 w-1.5 rounded-full bg-accent-cyan transition-transform duration-300 group-hover:scale-125"
                  />
                </span>
                <span className="font-display text-base font-bold tracking-tight text-text-primary transition-colors duration-200 group-hover:text-accent-purple-text">
                  {portfolioData.brand.name}
                </span>
              </motion.a>

              <p className="mt-3 text-sm text-text-secondary">
                {portfolioData.brand.headline}
              </p>
            </div>

            {/* Verified Social & Email Icons */}
            <StaggerGroup staggerDelay={0.07} className="flex items-center gap-3">
              {portfolioData.socials.map((social) => (
                <StaggerItem key={social.id} variant="scale">
                  <MagneticButton strength={0.22} maxOffset={5}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${social.label} (opens in a new tab)`}
                      className="surface-glass group flex h-11 w-11 items-center justify-center rounded-full text-text-secondary transition-all duration-200 hover:border-accent-cyan/50 hover:text-text-primary hover:shadow-[0_0_20px_-6px_var(--glow-cyan)]"
                    >
                      {social.id === 'github' ? (
                        <Github
                          className="h-4 w-4 transition-transform duration-200 group-hover:scale-110"
                          aria-hidden="true"
                        />
                      ) : (
                        <Linkedin
                          className="h-4 w-4 transition-transform duration-200 group-hover:scale-110"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  </MagneticButton>
                </StaggerItem>
              ))}

              <StaggerItem variant="scale">
                <MagneticButton strength={0.22} maxOffset={5}>
                  <a
                    href={`mailto:${portfolioData.contact.email}`}
                    aria-label={`Email ${portfolioData.brand.name}`}
                    className="surface-glass group flex h-11 w-11 items-center justify-center rounded-full text-text-secondary transition-all duration-200 hover:border-accent-purple/50 hover:text-text-primary hover:shadow-[0_0_20px_-6px_var(--glow)]"
                  >
                    <Mail
                      className="h-4 w-4 transition-transform duration-200 group-hover:scale-110"
                      aria-hidden="true"
                    />
                  </a>
                </MagneticButton>
              </StaggerItem>
            </StaggerGroup>
          </div>
        </Reveal>

        {/* Navigation Links & Copyright */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-border-soft pt-6 md:flex-row md:items-center">
          <nav aria-label="Footer navigation">
            <StaggerGroup staggerDelay={0.04} className="flex flex-wrap gap-x-5 gap-y-2">
              {portfolioData.footerNavigation.map((item) => (
                <StaggerItem key={item.id} variant="up">
                  <a
                    href={item.href}
                    className="relative inline-flex min-h-9 items-center py-1 text-xs font-medium text-text-secondary transition-colors duration-200 after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:scale-x-0 after:bg-gradient-to-r after:from-accent-purple after:to-accent-cyan after:transition-transform after:duration-200 hover:text-text-primary hover:after:scale-x-100 motion-reduce:after:transition-none sm:text-sm"
                  >
                    {item.label}
                  </a>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </nav>

          <p className="text-xs text-text-muted sm:text-sm">
            &copy; {currentYear} {portfolioData.brand.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
