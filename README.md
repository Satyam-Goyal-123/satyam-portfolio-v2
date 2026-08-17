# Satyam Goyal — Portfolio v2

A completely new implementation of Satyam Goyal's personal portfolio: one
shared portfolio data layer rendered through five genuinely different
visual/interaction experiences (Monochrome, Windows XP, Futuristic, Anime,
Retro).

The previous portfolio (`https://github.com/Satyam-Goyal-123/Portfolio`) is
reference material only and is not touched by this project.

## Status

**Phase 1 — New Project Foundation.** The five themes are not implemented
yet — this establishes the architecture they will be built on. See
`docs/architecture-decisions.md` for what was decided and why, and the
Phase 1 report delivered alongside this project for full details.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Scripts

| Command                           | Purpose                                                           |
| --------------------------------- | ----------------------------------------------------------------- |
| `npm run dev`                     | Start the dev server                                              |
| `npm run build`                   | Production build                                                  |
| `npm run start`                   | Serve the production build                                        |
| `npm run typecheck`               | TypeScript, no emit                                               |
| `npm run lint` / `lint:fix`       | ESLint                                                            |
| `npm run format` / `format:check` | Prettier                                                          |
| `npm run test` / `test:watch`     | Vitest unit tests                                                 |
| `npm run test:e2e`                | Playwright e2e tests (requires `npx playwright install` once)     |
| `npm run validate`                | typecheck + lint + format check + unit tests + build, in one shot |

## Folder structure

```
app/          Next.js App Router entry (layout, root page, global CSS)
components/   Theme-agnostic shared components (ThemeSelector, ExternalLink, a11y helpers)
themes/       One folder per theme; a theme may not import from another theme
lib/
  data/       The single shared, typed portfolio content source
  theme/      ThemeProvider, theme registry
  a11y/       useReducedMotion, useIsTouchDevice
  hooks/      Cross-theme behavioral hooks (e.g. useProjectNavigation)
public/       Static assets
styles/       Base CSS tokens + one token file per theme
tests/        unit/ (Vitest) and e2e/ (Playwright)
docs/         Architecture decisions and phase reports
```

## Editing portfolio content

All real content lives in `lib/data/*.ts` — `profile.ts`, `skills.ts`,
`projects.ts`, `links.ts`. Every theme renders this same data; there is no
per-theme copy to keep in sync. See `lib/data/types.ts` for the shape.

Two fields are currently placeholders pending your confirmation:
`profile.photoSrc` and `profile.resumeHref`.
