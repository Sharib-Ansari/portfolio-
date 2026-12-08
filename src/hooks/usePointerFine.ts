import { useSyncExternalStore } from 'react';

const QUERY = '(pointer: fine) and (hover: hover)';

let mediaQueryList: MediaQueryList | null = null;

function getMediaQueryList(): MediaQueryList | null {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return null;
  }
  if (!mediaQueryList) {
    mediaQueryList = window.matchMedia(QUERY);
  }
  return mediaQueryList;
}

function subscribe(callback: () => void): () => void {
  const mql = getMediaQueryList();
  if (!mql) {
    return () => {};
  }

  if (typeof mql.addEventListener === 'function') {
    mql.addEventListener('change', callback);
    return () => mql.removeEventListener('change', callback);
  }

  mql.addListener(callback);
  return () => mql.removeListener(callback);
}

function getSnapshot(): boolean {
  return getMediaQueryList()?.matches ?? false;
}

function getServerSnapshot(): boolean {
  return false;
}

/**
 * Returns true only when the active primary input device supports hover and fine pointer
 * (i.e. mouse/trackpad on desktop), using a single shared MediaQueryList subscription.
 */
export function usePointerFine(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
