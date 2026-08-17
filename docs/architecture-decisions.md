# Architecture Decisions Log

This file tracks significant architecture decisions as the project moves
through phases, per `07_CLAUDE_WORKFLOW.md`'s phase-discipline requirement
to document important changes.

## Phase 1 — New Project Foundation

- **Stack confirmed:** Next.js (App Router) + React + TypeScript, CSS
  Modules + CSS custom properties (no Tailwind, no CSS-in-JS runtime), Motion
  for animation, React Three Fiber + drei reserved for the Futuristic theme
  only, Vitest + React Testing Library for unit tests, Playwright for e2e.
- **Tailwind removed:** `create-next-app`'s default template installs
  Tailwind; it was uninstalled immediately since the approved stack is CSS
  Modules + CSS variables, not Tailwind.
- **Theming mechanism:** a `data-theme` attribute on `<html>`, set by
  `ThemeProvider`, with each theme's CSS variable token file scoped via
  `[data-theme="…"]`. All five token files are imported globally (they are
  tiny) — only each theme's _JS implementation_ is code-split/lazy-loaded,
  not its CSS tokens.
- **Theme switching state:** React Context (`ThemeProvider`/`useTheme`),
  persisted to `localStorage` under `portfolio:active-theme`. This is
  cosmetic preference storage, the same category already approved for the
  cookie-consent interaction — not a backend/state concern.
- **Project navigation:** a single `useProjectNavigation(projects)` hook is
  the only place "current index" / "01 / TOTAL" logic lives. All theme
  phases (Monochrome scroll story, Futuristic orbital system, Retro
  side-by-side viewer, etc.) must reuse this hook rather than reimplement
  counting logic locally.
- **CSP deferred:** other security headers (X-Content-Type-Options,
  Referrer-Policy, Permissions-Policy) are set now; Content-Security-Policy
  is intentionally deferred to Phase 13 once the real asset origins for
  every theme are known — see comment in `next.config.ts`.
- **No database/auth/CMS/analytics added.** Nothing in Phase 1 scope
  requires one.
- **Deployment target:** Vercel, per your Phase 1 authorization. The
  project has no GitHub-Pages-specific configuration.
- **GitHub repository:** not created by Claude — I don't have GitHub write
  access from this environment. The project is delivered as a file archive
  for you (or your own git/GitHub tooling) to push to the new
  `satyam-portfolio-v2` repository.
- **Fonts:** the Next.js default template's Google-hosted Geist fonts were
  removed. This sandbox's network policy could not reach
  `fonts.googleapis.com` at build time, which is a sandbox limitation, not
  a real deployment constraint (Vercel's build servers can reach it) — but
  removing the dependency is also the more robust, more spec-aligned
  choice: it drops an unnecessary third-party build-time dependency and
  keeps Phase 1 on the neutral system-font stack already defined in
  `styles/base-tokens.css`. Real typography per theme (e.g. Monochrome's
  serif display type) is a decision for that theme's own implementation
  phase, self-hosted via `next/font/local` if a custom font is chosen.

## Phase 1 validation results

All of the following were run clean, in this order, via `npm run
validate`:

1. `tsc --noEmit` — 0 errors (with `strict`, `noUncheckedIndexedAccess`,
   `noImplicitReturns`, `noFallthroughCasesInSwitch` all enabled)
2. `eslint` (Next.js core-web-vitals + TypeScript + Prettier-compatible
   config) — 0 errors, 0 warnings
3. `prettier --check .` — all files formatted
4. `vitest run` — 14/14 unit tests passing across 3 suites (shared data
   integrity, `useProjectNavigation`, `ThemeProvider`)
5. `next build` — compiles and statically prerenders successfully

Additionally verified manually: `npm audit` reports 0 vulnerabilities; a
production server (`next start`) was smoke-tested and returns HTTP 200
with the real profile content rendered and the configured security headers
(`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`) present
on the response.

Playwright e2e tests are written (`tests/e2e/theme-switching.spec.ts`) but
could not be executed in this sandbox — `npx playwright install` needs to
download browser binaries from a domain outside this environment's network
allowlist. Run `npx playwright install && npm run test:e2e` locally or in
CI to execute them.

## Open items carried from Phase 0/1 into later phases

- Real profile photo asset (`lib/data/profile.ts` currently points at a
  placeholder path).
- Resume link/asset (not yet confirmed).
- One project's description bullet ("Health Care App") was corrected from
  an apparent copy-paste error found on the live site (it displayed the
  Movie Booking project's bullet text) — flagged for your confirmation of
  the real description.
- 2D/SVG vs. 3D/R3F decision for the Futuristic orbital system — deferred
  to Phase 7, per Phase 0 report.
