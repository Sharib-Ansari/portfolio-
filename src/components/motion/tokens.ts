import type { Variants } from 'motion/react';

/**
 * Shared motion timing, easing, spring tokens, and reusable animation presets.
 */
export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;
export const EASE_CIRC = [0.16, 1, 0.3, 1] as const;

export const MOTION_DURATION = {
  fast: 0.16,
  hover: 0.2,
  button: 0.22,
  panel: 0.25,
  card: 0.3,
  text: 0.56,
  reveal: 0.62,
} as const;

export const SPRING_MAGNETIC = {
  stiffness: 280,
  damping: 22,
  mass: 0.4,
} as const;

export const SPRING_TILT = {
  stiffness: 210,
  damping: 24,
  mass: 0.55,
} as const;

export const SPRING_NAV_PILL = {
  type: 'spring' as const,
  stiffness: 380,
  damping: 30,
};

export const SPRING_BACK_TO_TOP = {
  type: 'spring' as const,
  stiffness: 320,
  damping: 26,
};

export const SPRING_REVEAL = {
  type: 'spring' as const,
  stiffness: 220,
  damping: 26,
  mass: 0.7,
};

export const revealUp: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: MOTION_DURATION.reveal, ease: EASE_OUT_EXPO },
  },
};

export const revealLeft: Variants = {
  hidden: { opacity: 0, x: -34 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: MOTION_DURATION.reveal, ease: EASE_OUT_EXPO },
  },
};

export const revealRight: Variants = {
  hidden: { opacity: 0, x: 34 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: MOTION_DURATION.reveal, ease: EASE_OUT_EXPO },
  },
};

export const revealScale: Variants = {
  hidden: { opacity: 0, scale: 0.93, y: 14 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.58, ease: EASE_OUT_EXPO },
  },
};

export const revealBlur: Variants = {
  hidden: { opacity: 0, y: 18, filter: 'blur(8px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.64, ease: EASE_OUT_EXPO },
  },
};

export const imageReveal: Variants = {
  hidden: {
    opacity: 0,
    scale: 1.07,
    clipPath: 'inset(10% 0% 10% 0% round 0.75rem)',
  },
  visible: {
    opacity: 1,
    scale: 1,
    clipPath: 'inset(0% 0% 0% 0% round 0.75rem)',
    transition: { duration: 0.75, ease: EASE_OUT_EXPO },
  },
};

export const staggerChildren = (stagger = 0.08, delay = 0.04): Variants => ({
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: stagger,
      delayChildren: delay,
    },
  },
});

export const hoverLift = {
  y: -4,
  transition: { duration: MOTION_DURATION.card, ease: EASE_OUT_EXPO },
};

export const hoverGlow = {
  scale: 1.015,
  transition: { duration: MOTION_DURATION.button, ease: EASE_OUT_EXPO },
};
