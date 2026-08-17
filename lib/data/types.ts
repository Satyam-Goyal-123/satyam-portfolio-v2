/**
 * Shared, framework-agnostic content types.
 *
 * These describe the SINGLE source of truth for portfolio content.
 * No theme may define its own parallel copy of this data — every
 * theme imports and renders these same shapes.
 */

export interface Profile {
  name: string;
  tagline: string;
  roleLabel: string;
  bio: string;
  photoSrc: string;
  resumeHref: string;
}

export type SkillCategory = 'language' | 'framework' | 'tool' | 'design';

export interface Skill {
  id: string;
  name: string;
  iconSrc: string;
  category?: SkillCategory;
}

export interface ProjectLink {
  /** Human-readable label, e.g. "Open Project", "GitHub", "Source", "Documentation" */
  label: string;
  href: string;
}

/**
 * Optional deeper case-study fields.
 *
 * IMPORTANT: these must be left `undefined` when the real information has
 * not been supplied. Never fabricate problem statements, challenges,
 * results, metrics, or architecture descriptions.
 */
export interface ProjectDetail {
  problem?: string;
  objective?: string;
  implementation?: string;
  challenges?: string;
  result?: string;
}

export interface Project {
  /** Stable slug, used as a React key and for deep-linking. e.g. "movie-booking-website" */
  id: string;
  title: string;
  /** Display string as it should appear in the UI, e.g. "December 2023" */
  date: string;
  /** ISO date string used for reliable chronological ordering. */
  sortDate: string;
  /** Short one/two-line description, always present. */
  summary: string;
  /** Existing short bullet facts carried over from the current portfolio. */
  bullets: string[];
  technologies?: string[];
  previewImageSrc?: string;
  previewVideoSrc?: string;
  detail?: ProjectDetail;
  links: ProjectLink[];
}

export interface LinkItem {
  id: string;
  label: string;
  href: string;
  /** Path to an icon asset, or an identifier resolved by an Icon component. */
  icon: string;
}
