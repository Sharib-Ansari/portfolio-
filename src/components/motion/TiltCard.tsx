import { type PointerEvent, type ReactNode, useCallback, useEffect, useRef } from 'react';
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { usePointerFine } from '../../hooks/usePointerFine';
import { SpotlightOverlay, type SpotlightVariant } from './Spotlight';
import { EASE_OUT_EXPO, MOTION_DURATION, SPRING_TILT } from './tokens';

export interface TiltCardProps {
  children: ReactNode;
  maxTiltX?: number;
  maxTiltY?: number;
  imageParallax?: number;
  hoverLift?: number;
  spotlight?: boolean;
  spotlightVariant?: SpotlightVariant;
  spotlightSize?: number;
  spotlightAlpha?: number;
  cursorType?: 'project' | 'card';
  wrapperClassName?: string;
  className?: string;
  innerClassName?: string;
  contentClassName?: string;
}

/**
 * Reusable desktop 3D tilt container with spring-smoothed perspective rotation,
 * subtle CSS-variable image parallax (`--tilt-img-x`, `--tilt-img-y`),
 * and optional mouse-following radial spotlight (`--mouse-x`, `--mouse-y`).
 *
 * Automatically disables tilt and pointer-tracking on touch devices and when
 * `prefers-reduced-motion` is enabled, with zero React re-renders on move.
 */
export function TiltCard({
  children,
  maxTiltX = 3.8,
  maxTiltY = 4.5,
  imageParallax = 5,
  hoverLift = -4,
  spotlight = true,
  spotlightVariant = 'prism',
  spotlightSize = 400,
  spotlightAlpha = 0.14,
  cursorType = 'project',
  wrapperClassName = '',
  className = '',
  innerClassName = '',
  contentClassName = 'relative z-10',
}: TiltCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const rafRef = useRef<number | null>(null);
  const pointerCoordsRef = useRef({ x: 0, y: 0 });

  const isPointerFine = usePointerFine();
  const shouldReduceMotion = useReducedMotion() ?? false;
  const enabled = isPointerFine && !shouldReduceMotion;

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const smoothX = useSpring(rawX, SPRING_TILT);
  const smoothY = useSpring(rawY, SPRING_TILT);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [maxTiltX, -maxTiltX]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-maxTiltY, maxTiltY]);

  useMotionValueEvent(smoothX, 'change', (value) => {
    if (!enabled || !cardRef.current) {
      return;
    }
    const shiftX = (value * imageParallax * 2).toFixed(2);
    cardRef.current.style.setProperty('--tilt-img-x', `${shiftX}px`);
  });

  useMotionValueEvent(smoothY, 'change', (value) => {
    if (!enabled || !cardRef.current) {
      return;
    }
    const shiftY = (value * imageParallax * 2).toFixed(2);
    cardRef.current.style.setProperty('--tilt-img-y', `${shiftY}px`);
  });

  useEffect(() => {
    if (!enabled && cardRef.current) {
      rawX.set(0);
      rawY.set(0);
      cardRef.current.style.setProperty('--tilt-img-x', '0px');
      cardRef.current.style.setProperty('--tilt-img-y', '0px');
    }
  }, [enabled, rawX, rawY]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handlePointerMove = useCallback(
    (event: PointerEvent<HTMLElement>) => {
      if (!enabled || event.pointerType !== 'mouse' || !cardRef.current) {
        return;
      }

      const rect = cardRef.current.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) {
        return;
      }

      const localX = event.clientX - rect.left;
      const localY = event.clientY - rect.top;

      rawX.set(Math.max(-0.5, Math.min(0.5, localX / rect.width - 0.5)));
      rawY.set(Math.max(-0.5, Math.min(0.5, localY / rect.height - 0.5)));

      pointerCoordsRef.current.x = localX;
      pointerCoordsRef.current.y = localY;

      if (rafRef.current !== null) {
        return;
      }

      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        if (!cardRef.current) {
          return;
        }
        cardRef.current.style.setProperty('--mouse-x', `${pointerCoordsRef.current.x}px`);
        cardRef.current.style.setProperty('--mouse-y', `${pointerCoordsRef.current.y}px`);
      });
    },
    [enabled, rawX, rawY],
  );

  const handlePointerLeave = useCallback(() => {
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  return (
    <div
      style={enabled ? { perspective: 1150 } : undefined}
      className={wrapperClassName}
    >
      <motion.article
        ref={cardRef}
        data-cursor={cursorType}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerCancel={handlePointerLeave}
        whileHover={enabled ? { y: hoverLift } : undefined}
        transition={{ duration: MOTION_DURATION.card, ease: EASE_OUT_EXPO }}
        style={enabled ? { rotateX, rotateY } : undefined}
        className={`group group/spotlight relative ${className}`}
      >
        <div className={`relative overflow-hidden ${innerClassName}`}>
          {spotlight && (
            <SpotlightOverlay
              variant={spotlightVariant}
              size={spotlightSize}
              alpha={spotlightAlpha}
            />
          )}
          <div className={contentClassName}>{children}</div>
        </div>
      </motion.article>
    </div>
  );
}
