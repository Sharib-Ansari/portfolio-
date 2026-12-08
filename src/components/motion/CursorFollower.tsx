import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { usePointerFine } from '../../hooks/usePointerFine';

type CursorState = 'default' | 'button' | 'link' | 'project' | 'card' | 'text' | 'input';

function resolveCursorState(target: EventTarget | null): CursorState {
  if (!(target instanceof Element)) {
    return 'default';
  }

  if (target.closest('input, textarea, select, [contenteditable="true"]')) {
    return 'input';
  }

  if (
    target.closest(
      'button, [role="button"], .btn-primary, .btn-secondary, [data-cursor="button"]',
    )
  ) {
    return 'button';
  }

  if (target.closest('a, [role="link"], [data-cursor="link"]')) {
    return 'link';
  }

  if (target.closest('[data-cursor="project"]')) {
    return 'project';
  }

  if (target.closest('[data-cursor="card"]')) {
    return 'card';
  }

  if (
    target.closest(
      'p, span, h1, h2, h3, h4, h5, h6, li, label, blockquote, code, strong, em',
    )
  ) {
    return 'text';
  }

  return 'default';
}

/**
 * Refined desktop-only custom cursor accent consisting of:
 * 1. An accurate central pointer indicator.
 * 2. A smooth-following circular follower ring (disabled under reduced motion).
 * 3. A subtle purple/cyan ambient radial glow.
 *
 * Preserves the native browser cursor and text selection at all times,
 * uses `pointer-events: none`, and performs zero React re-renders per frame.
 */
export function CursorFollower() {
  const isPointerFine = usePointerFine();
  const shouldReduceMotion = useReducedMotion() ?? false;

  const rootRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isPointerFine) {
      return;
    }

    const root = rootRef.current;
    const glow = glowRef.current;
    const ring = ringRef.current;
    const dot = dotRef.current;

    if (!root || !dot) {
      return;
    }

    let targetX = -200;
    let targetY = -200;
    let followerX = -200;
    let followerY = -200;
    let rafId: number | null = null;
    let isVisible = false;
    let currentState: CursorState = 'default';

    const setVisibility = (visible: boolean) => {
      if (isVisible === visible) {
        return;
      }
      isVisible = visible;
      root.dataset.cursorVisible = visible ? 'true' : 'false';
    };

    const updateStateFromTarget = (target: EventTarget | null) => {
      const nextState = resolveCursorState(target);
      if (nextState !== currentState) {
        currentState = nextState;
        root.dataset.cursorState = nextState;
      }
    };

    const applyDirectTransforms = (x: number, y: number) => {
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
      if (shouldReduceMotion) {
        if (glow) {
          glow.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
        }
        return;
      }
    };

    const tick = () => {
      const ease = 0.18;
      const dx = targetX - followerX;
      const dy = targetY - followerY;

      followerX += dx * ease;
      followerY += dy * ease;

      if (ring) {
        ring.style.transform = `translate3d(${followerX}px, ${followerY}px, 0) translate(-50%, -50%)`;
      }
      if (glow) {
        glow.style.transform = `translate3d(${followerX}px, ${followerY}px, 0) translate(-50%, -50%)`;
      }

      if (Math.abs(dx) < 0.15 && Math.abs(dy) < 0.15) {
        followerX = targetX;
        followerY = targetY;
        if (ring) {
          ring.style.transform = `translate3d(${followerX}px, ${followerY}px, 0) translate(-50%, -50%)`;
        }
        if (glow) {
          glow.style.transform = `translate3d(${followerX}px, ${followerY}px, 0) translate(-50%, -50%)`;
        }
        rafId = null;
        return;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') {
        return;
      }

      targetX = event.clientX;
      targetY = event.clientY;

      if (!isVisible) {
        followerX = targetX;
        followerY = targetY;
        if (ring && !shouldReduceMotion) {
          ring.style.transform = `translate3d(${followerX}px, ${followerY}px, 0) translate(-50%, -50%)`;
        }
        if (glow && !shouldReduceMotion) {
          glow.style.transform = `translate3d(${followerX}px, ${followerY}px, 0) translate(-50%, -50%)`;
        }
        setVisibility(true);
      }

      applyDirectTransforms(targetX, targetY);
      updateStateFromTarget(event.target);

      if (!shouldReduceMotion && rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const handlePointerOver = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') {
        return;
      }
      updateStateFromTarget(event.target);
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') {
        return;
      }
      root.dataset.cursorPressed = 'true';
    };

    const handlePointerUp = () => {
      root.dataset.cursorPressed = 'false';
    };

    const handleMouseLeave = () => {
      setVisibility(false);
    };

    const handleWindowBlur = () => {
      setVisibility(false);
      root.dataset.cursorPressed = 'false';
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerover', handlePointerOver, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    document.documentElement.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('blur', handleWindowBlur);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerover', handlePointerOver);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
      document.documentElement.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('blur', handleWindowBlur);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [isPointerFine, shouldReduceMotion]);

  if (!isPointerFine) {
    return null;
  }

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      data-cursor-visible="false"
      data-cursor-state="default"
      data-cursor-pressed="false"
      data-reduced-motion={shouldReduceMotion ? 'true' : 'false'}
      className="custom-cursor-root pointer-events-none fixed inset-0 z-[80] overflow-hidden"
    >
      {/* Subtle purple/cyan ambient glow */}
      <div ref={glowRef} className="custom-cursor-glow" />

      {/* Smooth-following circular follower (disabled when reduced motion is active) */}
      {!shouldReduceMotion && <div ref={ringRef} className="custom-cursor-ring" />}

      {/* Accurate central pointer indicator */}
      <div ref={dotRef} className="custom-cursor-dot" />
    </div>
  );
}
