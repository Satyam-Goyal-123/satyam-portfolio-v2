'use client';

import { useSyncExternalStore } from 'react';

const QUERY = '(hover: none) and (pointer: coarse)';

function subscribe(callback: () => void) {
  if (typeof window === 'undefined' || !window.matchMedia) return () => {};
  const mediaQuery = window.matchMedia(QUERY);
  mediaQuery.addEventListener('change', callback);
  return () => mediaQuery.removeEventListener('change', callback);
}

function getSnapshot() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia(QUERY).matches;
}

function getServerSnapshot() {
  return false;
}

/**
 * Best-effort touch-capable detection.
 *
 * This does NOT replace providing a touch alternative for hover
 * interactions everywhere — every hover interaction must have a working
 * tap/press equivalent regardless of what this hook reports (a device can
 * have both pointer types). It is only for deciding *default* affordances
 * (e.g. whether to show a hint like "tap to preview" vs "hover to preview").
 */
export function useIsTouchDevice(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
