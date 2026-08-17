'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react';
import { DEFAULT_THEME, THEME_REGISTRY, type ThemeId } from './registry';

const STORAGE_KEY = 'portfolio:active-theme';

interface ThemeContextValue {
  activeTheme: ThemeId;
  setTheme: (theme: ThemeId) => void;
  /** Theme currently being hover/press-previewed, or null when not previewing. */
  previewTheme: ThemeId | null;
  setPreviewTheme: (theme: ThemeId | null) => void;
  /** The theme that should currently be rendered/styled — preview takes priority. */
  displayedTheme: ThemeId;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

/**
 * Minimal external store wrapping `localStorage`'s persisted theme choice.
 *
 * Implemented as a real external store (rather than reading localStorage
 * inside a useEffect + setState) so it plays correctly with
 * `useSyncExternalStore` and avoids the "setState synchronously in an
 * effect" anti-pattern the linter flags — this is exactly the kind of
 * external, mutable, subscribable source that hook exists for.
 */
function readStoredTheme(): ThemeId | null {
  if (typeof window === 'undefined') return null;
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored && stored in THEME_REGISTRY) {
      return stored as ThemeId;
    }
  } catch {
    // localStorage may be unavailable (privacy mode, etc.) — fail silently
    // and fall back to the default theme. This is cosmetic state only.
  }
  return null;
}

type Listener = () => void;
const listeners = new Set<Listener>();
let currentStoredTheme: ThemeId = DEFAULT_THEME;
let hasHydratedFromStorage = false;

function subscribe(callback: Listener) {
  // First subscription happens on the client after mount — this is the
  // one point we read localStorage and, if it differs from the default,
  // notify. This mirrors what a "read once on mount" effect would do, but
  // expressed as part of the external store contract instead of a bare
  // setState-in-effect.
  if (!hasHydratedFromStorage) {
    hasHydratedFromStorage = true;
    const stored = readStoredTheme();
    if (stored && stored !== currentStoredTheme) {
      currentStoredTheme = stored;
      callback();
    }
  }
  listeners.add(callback);
  return () => listeners.delete(callback);
}

function getSnapshot(): ThemeId {
  return currentStoredTheme;
}

function getServerSnapshot(): ThemeId {
  return DEFAULT_THEME;
}

function persistTheme(theme: ThemeId) {
  currentStoredTheme = theme;
  try {
    window.localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Non-fatal — theme selection just won't persist across visits.
  }
  listeners.forEach((listener) => listener());
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const activeTheme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [previewTheme, setPreviewTheme] = useState<ThemeId | null>(null);

  const setTheme = useCallback((theme: ThemeId) => {
    persistTheme(theme);
  }, []);

  const displayedTheme = previewTheme ?? activeTheme;

  // Apply the active (or previewed) theme as a data attribute on <html> so
  // every theme's CSS variable token file (styles/themes/*.css) can scope
  // itself with `[data-theme="…"]`. This synchronizes React state with the
  // DOM (an external system) — the correct use of an effect, as opposed to
  // deriving component state from it.
  useEffect(() => {
    document.documentElement.dataset.theme = displayedTheme;
  }, [displayedTheme]);

  const value = useMemo<ThemeContextValue>(
    () => ({
      activeTheme,
      setTheme,
      previewTheme,
      setPreviewTheme,
      displayedTheme,
    }),
    [activeTheme, setTheme, previewTheme, displayedTheme],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
