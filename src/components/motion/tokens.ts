/**
 * Shared motion timing, easing, and spring tokens for Phase 4 interactions.
 * Keeps hover, button, card, and navigation transitions consistent across the portfolio.
 */
export const EASE_OUT_EXPO = [0.22, 1, 0.36, 1] as const;

export const MOTION_DURATION = {
  fast: 0.16,
  hover: 0.2,
  button: 0.22,
  panel: 0.24,
  card: 0.28,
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
