import type { ReactNode } from 'react';
import styles from './VisuallyHidden.module.css';

/**
 * Renders content that is available to assistive technology but not
 * visually displayed. Use for context that sighted users get from layout
 * alone (e.g. "(opens in a new tab)", extra label context for icon-only
 * buttons).
 */
export function VisuallyHidden({ children }: { children: ReactNode }) {
  return <span className={styles.visuallyHidden}>{children}</span>;
}
