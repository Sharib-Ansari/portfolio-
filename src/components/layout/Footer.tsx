import { motion, useReducedMotion } from 'motion/react';
import { Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { EASE_OUT_EXPO } from '../motion/Reveal';

export function Footer() {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative border-t border-border-soft bg-bg-primary/90 py-12">
      <div className="container-portfolio">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          {/* Brand & Tagline */}
          <div className="max-w-md">
            <a
              href="#home"
              className="group inline-flex items-center gap-3 rounded-xl focus-visible:outline-none"
            >
              <span className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-gradient-to-br from-accent-purple/25 via-bg-card to-accent-cyan/20">
                <span className="font-display text-sm font-bold tracking-tight text-text-primary">
                  {portfolioData.brand.initials}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute right-1.5 bottom-1.5 h-1.5 w-1.5 rounded-full bg-accent-cyan"
                />
              </span>
              <span className="font-display text-base font-bold tracking-tight text-text-primary">
                {portfolioData.brand.name}
              </span>
            </a>

            <p className="mt-3 text-sm text-text-secondary">
              {portfolioData.brand.headline}
            </p>
          </div>

          {/* Verified Social & Email Icons */}
          <div className="flex items-center gap-3">
            {portfolioData.socials.map((social) => (
              <motion.a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                className="surface-glass flex h-10 w-10 items-center justify-center rounded-full text-text-secondary transition-colors hover:border-accent-cyan/45 hover:text-text-primary"
              >
                {social.id === 'github' ? (
                  <Github className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Linkedin className="h-4 w-4" aria-hidden="true" />
                )}
              </motion.a>
            ))}

            <motion.a
              href={`mailto:${portfolioData.contact.email}`}
              aria-label={`Email ${portfolioData.brand.name}`}
              whileHover={shouldReduceMotion ? undefined : { y: -2 }}
              transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
              className="surface-glass flex h-10 w-10 items-center justify-center rounded-full text-text-secondary transition-colors hover:border-accent-purple/45 hover:text-text-primary"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </motion.a>
          </div>
        </div>

        {/* Navigation Links & Copyright */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/8 pt-6 md:flex-row md:items-center">
          <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2">
            {portfolioData.footerNavigation.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className="text-xs font-medium text-text-secondary transition-colors hover:text-text-primary sm:text-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <p className="text-xs text-text-muted sm:text-sm">
            &copy; {currentYear} {portfolioData.brand.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
