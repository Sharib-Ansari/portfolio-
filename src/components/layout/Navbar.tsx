import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { portfolioData } from '../../data/portfolio';
import { useActiveSection } from '../../hooks/useActiveSection';
import { MagneticButton } from '../motion/MagneticButton';
import { EASE_OUT_EXPO, MOTION_DURATION, SPRING_NAV_PILL } from '../motion/tokens';
import { ThemeToggle } from '../ui/ThemeToggle';

export function Navbar() {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const sectionIds = useMemo(
    () => portfolioData.navigation.map((item) => item.id),
    [],
  );
  const activeSection = useActiveSection(sectionIds, 'home');

  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) {
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:rounded-full focus:bg-bg-card focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-text-primary focus:ring-2 focus:ring-accent-cyan"
      >
        Skip to main content
      </a>

      {/* Click-outside backdrop for open mobile drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-nav-backdrop"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0.12 : MOTION_DURATION.fast }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-40 bg-bg-primary/55 backdrop-blur-[2px] md:hidden"
          />
        )}
      </AnimatePresence>

      <motion.header
        initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: shouldReduceMotion ? 0.2 : 0.45, ease: EASE_OUT_EXPO }}
        className={`fixed inset-x-0 top-0 z-50 w-full transition-all duration-300 ${
          isScrolled ? 'px-3 pt-2.5 sm:px-6 sm:pt-3' : 'px-3 pt-3.5 sm:px-6 sm:pt-5'
        }`}
      >
        <div className="mx-auto w-full max-w-6xl min-w-0">
          <nav
            aria-label="Primary navigation"
            className={`relative flex w-full items-center justify-between gap-2 rounded-2xl border px-3.5 py-2.5 transition-all duration-300 sm:px-5 ${
              isScrolled
                ? 'border-border-strong bg-[var(--surface-glass-scrolled)] shadow-[var(--shadow-elevated)] backdrop-blur-xl'
                : 'border-border-subtle bg-[var(--surface-glass-bg)] shadow-[var(--shadow)] backdrop-blur-lg'
            }`}
          >
            {/* Subtle top hairline sheen */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-accent-purple/35 to-transparent"
            />

            {/* Animated Brand Monogram */}
            <motion.a
              href="#home"
              whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
              transition={{ duration: MOTION_DURATION.hover, ease: EASE_OUT_EXPO }}
              className="group flex shrink-0 items-center gap-3 rounded-xl focus-visible:outline-none"
              aria-label={`${portfolioData.brand.name} — Back to top`}
            >
              <span className="relative flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border-subtle bg-gradient-to-br from-accent-purple/22 via-bg-card to-accent-cyan/20 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] transition-all duration-300 group-hover:border-accent-cyan/55 group-hover:shadow-[0_0_20px_-6px_var(--glow-cyan)]">
                <span className="font-display text-sm font-bold tracking-tight text-text-primary transition-transform duration-200 group-hover:scale-105">
                  {portfolioData.brand.initials}
                </span>
                <span
                  aria-hidden="true"
                  className="absolute right-1.5 bottom-1.5 h-1.5 w-1.5 rounded-full bg-accent-cyan transition-transform duration-300 group-hover:scale-125"
                />
              </span>
              <span className="hidden whitespace-nowrap font-display text-sm font-semibold tracking-tight text-text-primary transition-colors duration-200 group-hover:text-accent-purple-text sm:inline-block md:hidden lg:inline-block">
                {portfolioData.brand.name}
              </span>
            </motion.a>

            {/* Desktop Center Navigation Rail with Animated Active Pill */}
            <div className="hidden items-center gap-1 rounded-full border border-border-soft bg-bg-secondary/65 p-1 md:flex">
              {portfolioData.navigation.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    aria-current={isActive ? 'location' : undefined}
                    whileHover={shouldReduceMotion || isActive ? undefined : { y: -1 }}
                    whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
                    transition={{ duration: MOTION_DURATION.fast, ease: EASE_OUT_EXPO }}
                    className={`relative whitespace-nowrap rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-200 lg:px-4 ${
                      isActive
                        ? 'text-text-primary'
                        : 'text-text-secondary hover:bg-[var(--pill-hover-bg)] hover:text-text-primary'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="navbar-active-pill"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : SPRING_NAV_PILL
                        }
                        className="absolute inset-0 -z-10 rounded-full border border-accent-purple/30 bg-gradient-to-r from-accent-purple/22 via-accent-blue/16 to-accent-cyan/20 shadow-[0_2px_14px_-4px_var(--glow)]"
                      />
                    )}
                    <span className="relative z-10">{item.label}</span>
                  </motion.a>
                );
              })}
            </div>

            {/* Right Controls: Theme Toggle, CTA & Mobile Drawer Trigger */}
            <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
              <ThemeToggle />

              <MagneticButton strength={0.16} maxOffset={5} className="hidden md:inline-block">
                <a
                  href="#contact"
                  data-cursor="button"
                  className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-border-subtle bg-[var(--pill-bg)] px-3.5 py-1.5 text-xs font-semibold tracking-wide text-text-primary transition-all duration-200 hover:border-accent-cyan/50 hover:bg-[var(--pill-hover-bg)] hover:shadow-[0_0_20px_-8px_var(--glow-cyan)] lg:px-4"
                >
                  <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                    {!shouldReduceMotion && (
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-cyan opacity-60" />
                    )}
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-cyan" />
                  </span>
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight
                    className="h-3.5 w-3.5 text-text-secondary transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-cyan-text"
                    aria-hidden="true"
                  />
                </a>
              </MagneticButton>

              <motion.button
                ref={menuButtonRef}
                type="button"
                whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-nav-drawer"
                aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border-subtle bg-bg-card/85 text-text-primary transition-colors duration-200 hover:border-accent-purple/45 hover:bg-bg-elevated md:hidden"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {mobileMenuOpen ? (
                    <motion.span
                      key="close"
                      initial={shouldReduceMotion ? false : { rotate: -45, opacity: 0, scale: 0.85 }}
                      animate={{ rotate: 0, opacity: 1, scale: 1 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { rotate: 45, opacity: 0, scale: 0.85 }}
                      transition={{ duration: MOTION_DURATION.fast }}
                    >
                      <X className="h-5 w-5" aria-hidden="true" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="menu"
                      initial={shouldReduceMotion ? false : { rotate: 45, opacity: 0, scale: 0.85 }}
                      animate={{ rotate: 0, opacity: 1, scale: 1 }}
                      exit={shouldReduceMotion ? { opacity: 0 } : { rotate: -45, opacity: 0, scale: 0.85 }}
                      transition={{ duration: MOTION_DURATION.fast }}
                    >
                      <Menu className="h-5 w-5" aria-hidden="true" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>
            </div>
          </nav>

          {/* Animated Mobile Navigation Drawer */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.div
                id="mobile-nav-drawer"
                initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -10, scale: 0.98 }}
                transition={{
                  duration: shouldReduceMotion ? 0.15 : MOTION_DURATION.panel,
                  ease: EASE_OUT_EXPO,
                }}
                className="mt-2.5 overflow-hidden rounded-2xl border border-border-subtle bg-[var(--surface-drawer-bg)] p-3 shadow-[var(--shadow-elevated)] backdrop-blur-2xl md:hidden"
              >
                <div className="flex flex-col gap-1">
                  {portfolioData.navigation.map((item, index) => {
                    const isActive = activeSection === item.id;
                    return (
                      <motion.a
                        key={item.id}
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        aria-current={isActive ? 'location' : undefined}
                        initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
                        transition={{
                          duration: MOTION_DURATION.button,
                          delay: shouldReduceMotion ? 0 : index * 0.04,
                          ease: EASE_OUT_EXPO,
                        }}
                        className={`flex items-center justify-between rounded-xl px-4 py-3 text-base font-medium transition-colors duration-200 ${
                          isActive
                            ? 'border border-accent-purple/30 bg-gradient-to-r from-accent-purple/18 to-accent-cyan/14 text-text-primary'
                            : 'text-text-secondary hover:bg-[var(--pill-hover-bg)] hover:text-text-primary'
                        }`}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="h-2 w-2 rounded-full bg-accent-cyan shadow-[0_0_8px_var(--glow-cyan)]"
                          />
                        )}
                      </motion.a>
                    );
                  })}
                </div>

                <div className="mt-3 border-t border-border-subtle pt-3">
                  <a
                    href="#contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="btn-primary w-full justify-center py-2.5 text-sm"
                  >
                    <span>Start a Conversation</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.header>
    </>
  );
}
