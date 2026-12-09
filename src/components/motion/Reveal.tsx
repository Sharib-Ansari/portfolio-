import type { ReactNode } from 'react';
import { motion, useReducedMotion, type TargetAndTransition, type Variants } from 'motion/react';
import {
  EASE_OUT_EXPO,
  imageReveal,
  MOTION_DURATION,
  revealBlur,
  revealLeft,
  revealRight,
  revealScale,
  revealUp,
  staggerChildren,
} from './tokens';

export { EASE_OUT_EXPO };

export const DEFAULT_VIEWPORT = {
  once: true,
  amount: 'some',
} as const;

export const fadeUpVariants = revealUp;
export const scaleInVariants = revealScale;

export const fadeInVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      duration: 0.52,
      ease: EASE_OUT_EXPO,
    },
  },
};

export const staggerContainerVariants: Variants = staggerChildren(0.08, 0.05);

export const staggerItemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.56,
      ease: EASE_OUT_EXPO,
    },
  },
};

export type RevealVariant =
  | 'up'
  | 'down'
  | 'left'
  | 'right'
  | 'scale'
  | 'blur'
  | 'clip'
  | 'none';

export interface RevealProps {
  children: ReactNode;
  variant?: RevealVariant;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  delay?: number;
  duration?: number;
  distance?: number;
  once?: boolean;
  className?: string;
}

function getInitialTarget(
  kind: RevealVariant,
  distance: number,
): TargetAndTransition {
  switch (kind) {
    case 'up':
      return { opacity: 0, y: distance };
    case 'down':
      return { opacity: 0, y: -distance };
    case 'left':
      return { opacity: 0, x: -distance };
    case 'right':
      return { opacity: 0, x: distance };
    case 'scale':
      return { opacity: 0, scale: 0.93, y: 14 };
    case 'blur':
      return { opacity: 0, y: 18, filter: 'blur(8px)' };
    case 'clip':
      return {
        opacity: 0,
        y: 18,
        clipPath: 'inset(0% 0% 14% 0% round 1.5rem)',
      };
    case 'none':
      return { opacity: 0 };
  }
}

function getVisibleTarget(kind: RevealVariant): TargetAndTransition {
  switch (kind) {
    case 'blur':
      return { opacity: 1, x: 0, y: 0, filter: 'blur(0px)' };
    case 'clip':
      return {
        opacity: 1,
        x: 0,
        y: 0,
        clipPath: 'inset(0% 0% 0% 0% round 1.5rem)',
      };
    case 'scale':
      return { opacity: 1, scale: 1, x: 0, y: 0 };
    default:
      return { opacity: 1, x: 0, y: 0 };
  }
}

export function Reveal({
  children,
  variant,
  direction = 'up',
  delay = 0,
  duration = MOTION_DURATION.reveal,
  distance = 28,
  once = true,
  className = '',
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const resolvedVariant: RevealVariant = variant ?? direction;

  const initial: TargetAndTransition = shouldReduceMotion
    ? { opacity: 0 }
    : getInitialTarget(resolvedVariant, distance);
  const visible: TargetAndTransition = shouldReduceMotion
    ? { opacity: 1 }
    : getVisibleTarget(resolvedVariant);

  return (
    <motion.div
      initial={initial}
      whileInView={visible}
      viewport={{ once, amount: 'some' }}
      transition={{
        duration: shouldReduceMotion ? 0.18 : duration,
        delay: shouldReduceMotion ? 0 : delay,
        ease: EASE_OUT_EXPO,
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export interface ImageRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Smooth clip-path + depth scale reveal for project screenshots and portraits.
 */
export function ImageReveal({
  children,
  delay = 0.08,
  className = '',
}: ImageRevealProps) {
  const shouldReduceMotion = useReducedMotion() ?? false;

  return (
    <motion.div
      initial={shouldReduceMotion ? { opacity: 0 } : 'hidden'}
      whileInView={shouldReduceMotion ? { opacity: 1 } : 'visible'}
      viewport={{ once: true, amount: 'some' }}
      variants={
        shouldReduceMotion
          ? undefined
          : {
              hidden: imageReveal.hidden,
              visible: {
                opacity: 1,
                scale: 1,
                clipPath: 'inset(0% 0% 0% 0% round 0.75rem)',
                transition: {
                  duration: 0.72,
                  delay,
                  ease: EASE_OUT_EXPO,
                },
              },
            }
      }
      transition={shouldReduceMotion ? { duration: 0.18 } : undefined}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  once?: boolean;
  staggerDelay?: number;
  delayChildren?: number;
}

export function StaggerGroup({
  children,
  className = '',
  once = true,
  staggerDelay = 0.085,
  delayChildren = 0.05,
}: StaggerGroupProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount: 'some' }}
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: {
            staggerChildren: shouldReduceMotion ? 0 : staggerDelay,
            delayChildren: shouldReduceMotion ? 0 : delayChildren,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export type StaggerItemVariant = 'up' | 'left' | 'right' | 'scale' | 'blur';

const STAGGER_VARIANT_MAP: Record<StaggerItemVariant, Variants> = {
  up: staggerItemVariants,
  left: revealLeft,
  right: revealRight,
  scale: revealScale,
  blur: revealBlur,
};

export function StaggerItem({
  children,
  variant = 'up',
  className = '',
}: {
  children: ReactNode;
  variant?: StaggerItemVariant;
  className?: string;
}) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      variants={
        shouldReduceMotion
          ? {
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { duration: 0.18 } },
            }
          : STAGGER_VARIANT_MAP[variant]
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}
