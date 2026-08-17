import { test, expect } from '@playwright/test';

/**
 * Foundation-level smoke test. Later phases add real interaction coverage
 * per theme (drag/resize windows, orbital scroll, keyboard navigation,
 * etc.) — this only proves the Phase 1 skeleton works end to end.
 *
 * NOTE: requires Playwright browser binaries (`npx playwright install`),
 * which this sandbox's network policy could not download. Run this
 * locally or in CI where that download is permitted.
 */
test('theme switching updates the active theme and persists it', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Satyam Goyal' })).toBeVisible();

  const retroButton = page.getByRole('button', { name: /Retro theme/i });
  await retroButton.click();

  await expect(page.getByText(/Active theme:\s*Retro/i)).toBeVisible();

  await page.reload();
  await expect(page.getByText(/Active theme:\s*Retro/i)).toBeVisible();
});

test('skip link is the first focusable element', async ({ page }) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  const skipLink = page.getByText('Skip to main content');
  await expect(skipLink).toBeFocused();
});
