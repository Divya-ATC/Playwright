import { test, expect } from '@playwright/test';

test('has title', { tag: '@Smoke' }, async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});


