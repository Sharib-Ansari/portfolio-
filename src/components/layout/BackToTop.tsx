import { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { EASE_OUT_EXPO, MOTION_DURATION, SPRING_BACK_TO_TOP } from '../motion/tokens';

const VISIBILITY_SCROLL_THRESHOLD = 420;

export function BackToTop() {
  const { scrollY } = useScroll();
  const shouldReduceMotion = useReducedMotion() ?? false;
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const shouldShow = latest > VISIBILITY_SCROLL_THRESHOLD;
    if (shouldShow !== visible) {
      setVisible(shouldShow);
    }
  });

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: shouldReduceMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="back-to-top"
          type="button"
          onClick={handleScrollToTop}
          aria-label="Back to top"
          title="Back to top"
          initial={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 0.84, y: 14 }
          }
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 0.84, y: 14 }
          }
          whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.06 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.94 }}
          transition={
            shouldReduceMotion
              ? { duration: MOTION_DURATION.fast }
              : SPRING_BACK_TO_TOP
          }
          className="group fixed right-4 bottom-5 z-40 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-gradient-to-br from-violet-600 via-indigo-600 to-blue-600 text-white shadow-[0_12px_30px_-8px_rgba(124,58,237,0.65)] transition-shadow duration-200 hover:shadow-[0_16px_36px_-6px_rgba(37,99,235,0.65)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-accent-cyan sm:right-7 sm:bottom-7 sm:h-12 sm:w-12"
        >
          {/* Subtle top specular ring */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white/25 via-transparent to-transparent opacity-80"
          />
          <ArrowUp
            className="relative z-10 h-5 w-5 transition-transform duration-200 group-hover:-translate-y-0.5"
            style={{
              transitionTimingFunction: `cubic-bezier(${EASE_OUT_EXPO.join(',')})`,
            }}
            aria-hidden="true"
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
