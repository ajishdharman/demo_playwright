import { test, expect } from '@playwright/test';

test('homepage test', async ({ page }) => {
  await page.goto("http://localhost:5000");
  await expect(page).toHaveTitle(/Demo App/);
});