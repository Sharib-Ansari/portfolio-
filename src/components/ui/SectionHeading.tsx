import { motion, useReducedMotion } from 'motion/react';
import { TextReveal } from '../motion/TextReveal';
import { EASE_OUT_EXPO, MOTION_DURATION } from '../motion/tokens';

export interface SectionHeadingProps {
  id?: string;
  eyebrow?: string;
  title: string;
  highlight?: string;
  subtitle?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  highlight,
  subtitle,
  align = 'center',
  className = '',
}: SectionHeadingProps) {
  const shouldReduceMotion = useReducedMotion() ?? false;
  const isCentered = align === 'center';

  return (
    <div
      className={`mb-12 md:mb-16 ${
        isCentered ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left'
      } ${className}`}
    >
      {eyebrow && (
        <motion.div
          initial={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, scale: 0.9, filter: 'blur(6px)' }
          }
          whileInView={
            shouldReduceMotion
              ? { opacity: 1 }
              : { opacity: 1, scale: 1, filter: 'blur(0px)' }
          }
          viewport={{ once: true, amount: 'some' }}
          transition={{ duration: shouldReduceMotion ? 0.16 : 0.48, ease: EASE_OUT_EXPO }}
          className={`mb-3 inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-card/85 px-3.5 py-1 text-xs font-medium tracking-widest uppercase text-accent-cyan-text shadow-[var(--shadow)] ${
            isCentered ? 'justify-center' : ''
          }`}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-accent-cyan" aria-hidden="true" />
          <span>{eyebrow}</span>
        </motion.div>
      )}

      <h2
        id={id}
        className="font-display text-3xl font-bold tracking-tight text-text-primary sm:text-4xl md:text-5xl"
      >
        <TextReveal text={title} trigger="inView" wordDelay={0.045} />
        {highlight && (
          <>
            {' '}
            <TextReveal
              text={highlight}
              trigger="inView"
              delay={0.1}
              wordDelay={0.05}
              wordClassName="text-gradient"
            />
          </>
        )}
      </h2>

      <motion.div
        aria-hidden="true"
        initial={shouldReduceMotion ? { opacity: 0 } : { scaleX: 0, opacity: 0 }}
        whileInView={shouldReduceMotion ? { opacity: 1 } : { scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{
          duration: shouldReduceMotion ? 0.16 : 0.6,
          delay: shouldReduceMotion ? 0 : 0.14,
          ease: EASE_OUT_EXPO,
        }}
        className={`mt-4 h-1 w-20 rounded-full bg-gradient-to-r from-accent-purple via-accent-blue to-accent-cyan ${
          isCentered ? 'mx-auto origin-center' : 'origin-left'
        }`}
      />

      {subtitle && (
        <motion.p
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          transition={{
            duration: shouldReduceMotion ? 0.16 : MOTION_DURATION.reveal,
            delay: shouldReduceMotion ? 0 : 0.18,
            ease: EASE_OUT_EXPO,
          }}
          className="mt-5 text-base leading-relaxed text-text-secondary md:text-lg"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
