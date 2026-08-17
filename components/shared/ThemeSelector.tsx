'use client';

import { THEME_IDS, THEME_REGISTRY } from '@/lib/theme/registry';
import { useTheme } from '@/lib/theme/ThemeProvider';
import styles from './ThemeSelector.module.css';

/**
 * Functional theme selector foundation.
 *
 * Phase 1 scope: correct behavior only (switching, persistence, hover/press
 * preview wiring, keyboard operability). Each theme visually restyling this
 * component to match its own identity happens in that theme's phase — see
 * Master Spec Section 5 / UX Spec Section 2.
 */
export function ThemeSelector() {
  const { activeTheme, setTheme, previewTheme, setPreviewTheme } = useTheme();

  return (
    <nav aria-label="Choose theme" className={styles.selector}>
      <ul className={styles.list}>
        {THEME_IDS.map((id) => {
          const meta = THEME_REGISTRY[id];
          const isActive = activeTheme === id;
          return (
            <li key={id}>
              <button
                type="button"
                className={styles.option}
                aria-pressed={isActive}
                aria-label={`${meta.label} theme${isActive ? ' (active)' : ''}`}
                onClick={() => setTheme(id)}
                onMouseEnter={() => setPreviewTheme(id)}
                onMouseLeave={() => setPreviewTheme(null)}
                onFocus={() => setPreviewTheme(id)}
                onBlur={() => setPreviewTheme(null)}
                onTouchStart={() => setPreviewTheme(id)}
                onTouchEnd={() => setPreviewTheme(null)}
              >
                {meta.label}
              </button>
            </li>
          );
        })}
      </ul>
      {previewTheme && previewTheme !== activeTheme && (
        <p className={styles.previewHint} aria-live="polite">
          Previewing {THEME_REGISTRY[previewTheme].label}
        </p>
      )}
    </nav>
  );
}
