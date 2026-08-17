'use client';

import { useTheme } from '@/lib/theme/ThemeProvider';
import { THEME_REGISTRY } from '@/lib/theme/registry';
import { profile } from '@/lib/data/profile';
import { ThemeSelector } from './ThemeSelector';
import styles from './ThemeRouter.module.css';

/**
 * Renders the active theme's experience.
 *
 * PHASE 1 SCOPE: no theme's real visual experience exists yet — this
 * intentionally renders a minimal, identical placeholder for every theme
 * so the switching mechanism, data layer, and accessibility foundation can
 * be verified end to end.
 *
 * From Phase 4 onward, each branch below is replaced with a
 * `next/dynamic`-loaded `<XExperience />` from `themes/x/XExperience.tsx`
 * (heavy themes such as Futuristic loaded with `ssr: false`), so switching
 * themes never mounts more than the active one.
 */
export function ThemeRouter() {
  const { displayedTheme } = useTheme();
  const meta = THEME_REGISTRY[displayedTheme];

  return (
    <div className={styles.shell} data-active-theme={displayedTheme}>
      <header className={styles.header}>
        <ThemeSelector />
      </header>

      <main id="main-content" className={styles.main}>
        <p className={styles.eyebrow}>Foundation preview — Phase 1</p>
        <h1 className={styles.name}>{profile.name}</h1>
        <p className={styles.tagline}>{profile.tagline}</p>
        <p className={styles.role}>{profile.roleLabel}</p>

        <section aria-label="Active theme">
          <p>
            Active theme: <strong>{meta.label}</strong> — {meta.description}
          </p>
          <p className={styles.note}>
            This is a foundation placeholder, not the final {meta.label} experience. The real visual
            design for each theme is built in its own implementation phase.
          </p>
        </section>
      </main>
    </div>
  );
}
