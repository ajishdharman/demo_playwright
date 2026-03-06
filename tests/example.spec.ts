import { test, expect } from '@playwright/test';

test('homepage test', async ({ page }) => {
  await page.goto("https://demo-sandbox-gmqg.onrender.com");
  await expect(page).toHaveTitle(/Demo App/);
});