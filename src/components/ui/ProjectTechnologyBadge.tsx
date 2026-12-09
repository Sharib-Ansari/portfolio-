import { motion, useReducedMotion } from 'motion/react';
import { EASE_OUT_EXPO } from '../motion/tokens';

export interface ProjectTechnologyBadgeProps {
  label: string;
  accent?: 'default' | 'featured';
  index?: number;
}

export function ProjectTechnologyBadge({
  label,
  accent = 'default',
  index = 0,
}: ProjectTechnologyBadgeProps) {
  const shouldReduceMotion = useReducedMotion() ?? false;

  return (
    <motion.span
      initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.88, y: 6 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: shouldReduceMotion ? 0.14 : 0.34,
        delay: shouldReduceMotion ? 0 : index * 0.035,
        ease: EASE_OUT_EXPO,
      }}
      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium tracking-wide transition-all duration-200 hover:-translate-y-0.5 motion-reduce:hover:translate-y-0 ${
        accent === 'featured'
          ? 'border-border-subtle bg-[var(--pill-bg)] text-text-primary hover:border-accent-cyan/50 hover:bg-[var(--pill-hover-bg)]'
          : 'border-border-subtle bg-[var(--chip-bg)] text-text-primary hover:border-accent-purple/45 hover:bg-[var(--chip-hover-bg)]'
      }`}
    >
      {label}
    </motion.span>
  );
}
