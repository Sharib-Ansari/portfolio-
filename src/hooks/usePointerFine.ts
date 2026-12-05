import { useEffect, useState } from 'react';

/**
 * Returns true only when the active primary input device supports hover and fine pointer
 * (i.e. mouse/trackpad on desktop), allowing touch devices to skip hover-only effects.
 */
export function usePointerFine(): boolean {
  const [isPointerFine, setIsPointerFine] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }

    const mediaQuery = window.matchMedia('(pointer: fine) and (hover: hover)');
    const updateMatch = () => setIsPointerFine(mediaQuery.matches);

    updateMatch();

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', updateMatch);
      return () => mediaQuery.removeEventListener('change', updateMatch);
    }

    mediaQuery.addListener(updateMatch);
    return () => mediaQuery.removeListener(updateMatch);
  }, []);

  return isPointerFine;
}
