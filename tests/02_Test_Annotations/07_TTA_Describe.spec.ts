import { test, expect } from '@playwright/test';

test.describe('Login scenario of TTA cart', () => {
    test.skip('checkout with PayPal', async ({ page }) => {
        // never executes
    });

    // Use test.only(...) temporarily to focus a test; remove .only before committing.
    test('login as Pramod', async ({ page }) => {
        await page.goto("https://sdet.live");
    });
})