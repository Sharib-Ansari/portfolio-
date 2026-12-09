import { type PointerEvent, type ReactNode, useCallback, useEffect, useRef } from 'react';
import { useReducedMotion } from 'motion/react';
import { useTheme } from '../../context/ThemeContext';
import { usePointerFine } from '../../hooks/usePointerFine';

export type SpotlightVariant = 'purple' | 'blue' | 'cyan' | 'prism' | 'gold';

const DARK_SURFACE_GRADIENTS: Record<SpotlightVariant, string> = {
  prism:
    'radial-gradient(var(--spotlight-size, 340px) circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(139, 92, 246, var(--spotlight-alpha, 0.16)), rgba(56, 189, 248, 0.09) 42%, rgba(34, 211, 238, 0.05) 64%, transparent 78%)',
  purple:
    'radial-gradient(var(--spotlight-size, 320px) circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(139, 92, 246, var(--spotlight-alpha, 0.16)), rgba(56, 189, 248, 0.06) 50%, transparent 76%)',
  blue:
    'radial-gradient(var(--spotlight-size, 320px) circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(56, 189, 248, var(--spotlight-alpha, 0.15)), rgba(139, 92, 246, 0.06) 50%, transparent 76%)',
  cyan:
    'radial-gradient(var(--spotlight-size, 320px) circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(34, 211, 238, var(--spotlight-alpha, 0.15)), rgba(56, 189, 248, 0.06) 50%, transparent 76%)',
  gold:
    'radial-gradient(var(--spotlight-size, 360px) circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(251, 191, 36, var(--spotlight-alpha, 0.14)), rgba(139, 92, 246, 0.08) 48%, transparent 76%)',
};

const LIGHT_SURFACE_GRADIENTS: Record<SpotlightVariant, string> = {
  prism:
    'radial-gradient(var(--spotlight-size, 340px) circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(112, 87, 232, 0.1), rgba(57, 134, 223, 0.06) 44%, rgba(22, 166, 181, 0.03) 64%, transparent 78%)',
  purple:
    'radial-gradient(var(--spotlight-size, 320px) circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(112, 87, 232, 0.1), rgba(57, 134, 223, 0.04) 50%, transparent 76%)',
  blue:
    'radial-gradient(var(--spotlight-size, 320px) circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(57, 134, 223, 0.1), rgba(112, 87, 232, 0.04) 50%, transparent 76%)',
  cyan:
    'radial-gradient(var(--spotlight-size, 320px) circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(22, 166, 181, 0.1), rgba(57, 134, 223, 0.04) 50%, transparent 76%)',
  gold:
    'radial-gradient(var(--spotlight-size, 360px) circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(245, 158, 11, 0.11), rgba(112, 87, 232, 0.05) 50%, transparent 76%)',
};

const DARK_BORDER_GRADIENTS: Record<SpotlightVariant, string> = {
  prism:
    'radial-gradient(calc(var(--spotlight-size, 340px) * 0.78) circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(34, 211, 238, 0.45), rgba(139, 92, 246, 0.35) 45%, transparent 74%)',
  purple:
    'radial-gradient(calc(var(--spotlight-size, 320px) * 0.78) circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(139, 92, 246, 0.48), rgba(56, 189, 248, 0.22) 50%, transparent 74%)',
  blue:
    'radial-gradient(calc(var(--spotlight-size, 320px) * 0.78) circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(56, 189, 248, 0.48), rgba(139, 92, 246, 0.22) 50%, transparent 74%)',
  cyan:
    'radial-gradient(calc(var(--spotlight-size, 320px) * 0.78) circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(34, 211, 238, 0.48), rgba(56, 189, 248, 0.22) 50%, transparent 74%)',
  gold:
    'radial-gradient(calc(var(--spotlight-size, 360px) * 0.78) circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(251, 191, 36, 0.5), rgba(139, 92, 246, 0.26) 50%, transparent 74%)',
};

const LIGHT_BORDER_GRADIENTS: Record<SpotlightVariant, string> = {
  prism:
    'radial-gradient(calc(var(--spotlight-size, 340px) * 0.78) circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(112, 87, 232, 0.48), rgba(22, 166, 181, 0.36) 48%, transparent 74%)',
  purple:
    'radial-gradient(calc(var(--spotlight-size, 320px) * 0.78) circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(112, 87, 232, 0.5), rgba(57, 134, 223, 0.24) 50%, transparent 74%)',
  blue:
    'radial-gradient(calc(var(--spotlight-size, 320px) * 0.78) circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(57, 134, 223, 0.5), rgba(112, 87, 232, 0.24) 50%, transparent 74%)',
  cyan:
    'radial-gradient(calc(var(--spotlight-size, 320px) * 0.78) circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(22, 166, 181, 0.5), rgba(57, 134, 223, 0.24) 50%, transparent 74%)',
  gold:
    'radial-gradient(calc(var(--spotlight-size, 360px) * 0.78) circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(217, 119, 6, 0.48), rgba(112, 87, 232, 0.28) 50%, transparent 74%)',
};

/**
 * Attaches mouse-following `--mouse-x` and `--mouse-y` CSS custom properties
 * to any element ref without causing React re-renders.
 */
export function useSpotlight<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);
  const rafRef = useRef<number | null>(null);
  const coordsRef = useRef({ x: 0, y: 0 });
  const isPointerFine = usePointerFine();
  const shouldReduceMotion = useReducedMotion() ?? false;
  const enabled = isPointerFine && !shouldReduceMotion;

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const onPointerMove = useCallback(
    (event: PointerEvent<T>) => {
      if (!enabled || event.pointerType !== 'mouse' || !ref.current) {
        return;
      }

      const rect = ref.current.getBoundingClientRect();
      coordsRef.current.x = event.clientX - rect.left;
      coordsRef.current.y = event.clientY - rect.top;

      if (rafRef.current !== null) {
        return;
      }

      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = null;
        const node = ref.current;
        if (!node) {
          return;
        }
        node.style.setProperty('--mouse-x', `${coordsRef.current.x}px`);
        node.style.setProperty('--mouse-y', `${coordsRef.current.y}px`);
      });
    },
    [enabled],
  );

  return { ref, onPointerMove, enabled };
}

export interface SpotlightOverlayProps {
  variant?: SpotlightVariant;
  size?: number;
  alpha?: number;
  borderGlow?: boolean;
  roundedClassName?: string;
  active?: boolean;
}

/**
 * Pure CSS-variable-driven, theme-aware spotlight layers rendered below card content.
 */
export function SpotlightOverlay({
  variant = 'prism',
  size = 340,
  alpha = 0.15,
  borderGlow = true,
  roundedClassName = 'rounded-[inherit]',
  active,
}: SpotlightOverlayProps) {
  const { theme } = useTheme();
  const isPointerFine = usePointerFine();
  const shouldReduceMotion = useReducedMotion() ?? false;

  if (!isPointerFine || shouldReduceMotion) {
    return null;
  }

  const surfaceGradients =
    theme === 'light' ? LIGHT_SURFACE_GRADIENTS : DARK_SURFACE_GRADIENTS;
  const borderGradients =
    theme === 'light' ? LIGHT_BORDER_GRADIENTS : DARK_BORDER_GRADIENTS;

  const visibilityClass =
    active === undefined
      ? 'opacity-0 group-hover/spotlight:opacity-100'
      : active
        ? 'opacity-100'
        : 'opacity-0';

  return (
    <>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 z-0 transition-opacity duration-300 ease-out ${roundedClassName} ${visibilityClass}`}
        style={{
          ['--spotlight-size' as string]: `${size}px`,
          ['--spotlight-alpha' as string]: String(alpha),
          background: surfaceGradients[variant],
        }}
      />
      {borderGlow && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-0 p-[1px] transition-opacity duration-300 ease-out ${roundedClassName} ${visibilityClass}`}
          style={{
            ['--spotlight-size' as string]: `${size}px`,
            background: borderGradients[variant],
            WebkitMask:
              'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            WebkitMaskComposite: 'xor',
            mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
            maskComposite: 'exclude',
          }}
        />
      )}
    </>
  );
}

export interface SpotlightProps {
  children: ReactNode;
  variant?: SpotlightVariant;
  size?: number;
  alpha?: number;
  borderGlow?: boolean;
  className?: string;
  contentClassName?: string;
}

/**
 * Mouse-following ambient radial spotlight container.
 */
export function Spotlight({
  children,
  variant = 'prism',
  size = 320,
  alpha = 0.14,
  borderGlow = true,
  className = '',
  contentClassName = 'relative z-10 h-full',
}: SpotlightProps) {
  const { ref, onPointerMove } = useSpotlight<HTMLDivElement>();

  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      className={`group/spotlight relative overflow-hidden ${className}`}
    >
      <SpotlightOverlay
        variant={variant}
        size={size}
        alpha={alpha}
        borderGlow={borderGlow}
      />
      <div className={contentClassName}>{children}</div>
    </div>
  );
}
