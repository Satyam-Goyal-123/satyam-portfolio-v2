import styles from './SkipLink.module.css';

/**
 * Standard "skip to main content" link. Hidden until focused, first
 * focusable element on the page — required for keyboard users to bypass
 * the theme selector / desktop chrome and reach content directly.
 */
export function SkipLink({ targetId = 'main-content' }: { targetId?: string }) {
  return (
    <a href={`#${targetId}`} className={styles.skipLink}>
      Skip to main content
    </a>
  );
}
