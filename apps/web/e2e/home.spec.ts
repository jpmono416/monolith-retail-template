import { test, expect } from '@playwright/test';

test('home page loads', async ({ page }) => {
  await page.goto('/');
  await expect(
    page.getByRole('heading', { name: 'The Enchanted Labyrinth', level: 1 }),
  ).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Shop catalogue' })).toBeVisible();
});
