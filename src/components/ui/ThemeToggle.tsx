import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { EASE_OUT_EXPO, MOTION_DURATION } from '../motion/tokens';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const shouldReduceMotion = useReducedMotion() ?? false;
  const isLight = theme === 'light';

  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.04 }}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
      transition={{ duration: MOTION_DURATION.fast, ease: EASE_OUT_EXPO }}
      aria-label={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
      aria-pressed={isLight}
      title={isLight ? 'Switch to dark theme' : 'Switch to light theme'}
      data-cursor="button"
      className="group relative inline-flex h-11 min-w-11 shrink-0 items-center justify-center gap-2 overflow-hidden rounded-full border border-border-subtle bg-[var(--pill-bg)] px-2.5 text-xs font-semibold text-text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-colors duration-250 hover:border-accent-purple/45 hover:bg-[var(--pill-hover-bg)] hover:shadow-[0_0_20px_-6px_var(--glow)] sm:h-9 sm:min-w-9 sm:px-3"
    >
      {/* Subtle theme-reactive radial halo */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-250 group-hover:opacity-100"
        style={{
          background: isLight
            ? 'radial-gradient(circle at center, rgba(112, 87, 232, 0.16), transparent 70%)'
            : 'radial-gradient(circle at center, rgba(34, 211, 238, 0.18), transparent 70%)',
        }}
      />

      <span className="relative z-10 flex h-4.5 w-4.5 items-center justify-center">
        <AnimatePresence mode="wait" initial={false}>
          {isLight ? (
            <motion.span
              key="sun"
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, rotate: -65, scale: 0.6 }
              }
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, rotate: 65, scale: 0.6 }
              }
              transition={{ duration: MOTION_DURATION.hover, ease: EASE_OUT_EXPO }}
              className="flex items-center justify-center text-amber-500"
            >
              <Sun className="h-4 w-4" aria-hidden="true" />
            </motion.span>
          ) : (
            <motion.span
              key="moon"
              initial={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, rotate: 65, scale: 0.6 }
              }
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, rotate: -65, scale: 0.6 }
              }
              transition={{ duration: MOTION_DURATION.hover, ease: EASE_OUT_EXPO }}
              className="flex items-center justify-center text-accent-cyan"
            >
              <Moon className="h-4 w-4" aria-hidden="true" />
            </motion.span>
          )}
        </AnimatePresence>
      </span>

      <span className="relative z-10 hidden text-[11px] tracking-wide uppercase sm:inline">
        {isLight ? 'Light' : 'Dark'}
      </span>
    </motion.button>
  );
}
