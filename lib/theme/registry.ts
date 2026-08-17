/**
 * Theme registry — the single list of available themes and their metadata.
 *
 * Adding a new theme means adding one entry here plus a folder under
 * /themes; it must never require touching the shared data layer.
 */

export const THEME_IDS = ['monochrome', 'windows-xp', 'futuristic', 'anime', 'retro'] as const;

export type ThemeId = (typeof THEME_IDS)[number];

export interface ThemeMeta {
  id: ThemeId;
  /** Display label shown in the theme selector. */
  label: string;
  /** Short description used for accessible labels / previews. */
  description: string;
  /**
   * Path (relative to the repo, not a public URL) of this theme's CSS
   * variable token file. All token files are imported globally in
   * app/globals.css and scoped with a `[data-theme="…"]` selector, since
   * they are tiny — unlike a theme's JS implementation, there's no
   * lazy-loading benefit to gate this behind. Kept here mainly as
   * documentation of where each theme's tokens live.
   */
  tokensHref: string;
}

export const THEME_REGISTRY: Record<ThemeId, ThemeMeta> = {
  monochrome: {
    id: 'monochrome',
    label: 'Monochrome',
    description: 'Minimal, typography-led, editorial experience.',
    tokensHref: '/styles/themes/monochrome.css',
  },
  'windows-xp': {
    id: 'windows-xp',
    label: 'Windows XP',
    description: 'The portfolio as a functional desktop.',
    tokensHref: '/styles/themes/windows-xp.css',
  },
  futuristic: {
    id: 'futuristic',
    label: 'Futuristic',
    description: 'A sci-fi space interface with an orbital project system.',
    tokensHref: '/styles/themes/futuristic.css',
  },
  anime: {
    id: 'anime',
    label: 'Anime',
    description: 'Traditional Japanese ink and paper atmosphere.',
    tokensHref: '/styles/themes/anime.css',
  },
  retro: {
    id: 'retro',
    label: 'Retro',
    description: 'Editorial early-web brand aesthetic.',
    tokensHref: '/styles/themes/retro.css',
  },
};

export const DEFAULT_THEME: ThemeId = 'monochrome';
