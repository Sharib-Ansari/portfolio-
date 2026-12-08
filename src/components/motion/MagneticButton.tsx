import { type MouseEvent, type ReactNode, useCallback, useEffect, useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { usePointerFine } from '../../hooks/usePointerFine';
import { EASE_OUT_EXPO, MOTION_DURATION, SPRING_MAGNETIC } from './tokens';

export interface MagneticButtonProps {
  children: ReactNode;
  strength?: number;
  maxOffset?: number;
  hoverScale?: number;
  className?: string;
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

export function MagneticButton({
  children,
  strength = 0.2,
  maxOffset = 8,
  hoverScale = 1.02,
  className = '',
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isPointerFine = usePointerFine();
  const shouldReduceMotion = useReducedMotion() ?? false;
  const enabled = isPointerFine && !shouldReduceMotion;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const x = useSpring(rawX, SPRING_MAGNETIC);
  const y = useSpring(rawY, SPRING_MAGNETIC);

  const reset = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  useEffect(() => {
    if (!enabled) {
      reset();
    }
  }, [enabled, reset]);

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!enabled || !ref.current) {
      return;
    }

    const rect = ref.current.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);

    rawX.set(clamp(offsetX * strength, -maxOffset, maxOffset));
    rawY.set(clamp(offsetY * strength, -maxOffset, maxOffset));
  };

  return (
    <motion.div
      ref={ref}
      style={enabled ? { x, y } : undefined}
      whileHover={enabled ? { scale: hoverScale } : undefined}
      whileTap={shouldReduceMotion ? undefined : { scale: 0.97 }}
      transition={{ duration: MOTION_DURATION.button, ease: EASE_OUT_EXPO }}
      onMouseMove={handleMouseMove}
      onMouseLeave={reset}
      onPointerCancel={reset}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}
