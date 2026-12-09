import { motion, useReducedMotion } from 'motion/react';
import { EASE_OUT_EXPO, MOTION_DURATION } from './tokens';

export interface TextRevealProps {
  text: string;
  delay?: number;
  wordDelay?: number;
  trigger?: 'mount' | 'inView';
  className?: string;
  wordClassName?: string;
}

/**
 * Word-by-word masked reveal where each word slides smoothly out of an overflow mask.
 * Automatically simplifies to a clean opacity fade when reduced motion is preferred.
 */
export function TextReveal({
  text,
  delay = 0,
  wordDelay = 0.05,
  trigger = 'inView',
  className = '',
  wordClassName = '',
}: TextRevealProps) {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const words = text.split(' ');

  if (shouldReduceMotion) {
    return (
      <motion.span
        initial={{ opacity: 0 }}
        animate={trigger === 'mount' ? { opacity: 1 } : undefined}
        whileInView={trigger === 'inView' ? { opacity: 1 } : undefined}
        viewport={trigger === 'inView' ? { once: true, amount: 'some' } : undefined}
        transition={{ duration: MOTION_DURATION.fast }}
        className={className}
      >
        {text}
      </motion.span>
    );
  }

  return (
    <span className={className}>
      {words.map((word, index) => (
        <span
          key={`${word}-${index}`}
          className="inline-block overflow-hidden align-bottom pb-[0.06em]"
        >
          <motion.span
            className={`inline-block ${wordClassName}`}
            initial={{ y: '115%', opacity: 0 }}
            animate={trigger === 'mount' ? { y: '0%', opacity: 1 } : undefined}
            whileInView={trigger === 'inView' ? { y: '0%', opacity: 1 } : undefined}
            viewport={trigger === 'inView' ? { once: true, amount: 'some' } : undefined}
            transition={{
              duration: MOTION_DURATION.text,
              delay: delay + index * wordDelay,
              ease: EASE_OUT_EXPO,
            }}
          >
            {word}
            {index < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
