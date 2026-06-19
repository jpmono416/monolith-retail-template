import { test, expect } from '@playwright/test';

test('home page loads', async ({ page }) => {
  await page.goto('/');
  await expect(
    page.getByRole('heading', { name: 'Your local shop', level: 1 }),
  ).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Shop catalogue' })).toBeVisible();
});
