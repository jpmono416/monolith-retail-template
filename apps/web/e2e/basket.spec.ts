import { test, expect } from '@playwright/test';

test('visitor can add products and see basket totals', async ({ page }) => {
  await page.goto('/');

  await page.getByRole('button', { name: 'Add to basket' }).first().click();
  await page.getByRole('button', { name: 'Add to basket' }).nth(1).click();

  await expect(page.getByRole('link', { name: 'Basket (2)' })).toBeVisible();

  await page.getByRole('link', { name: 'Basket (2)' }).click();
  await expect(page.getByRole('heading', { name: 'Your basket' })).toBeVisible();

  const summaryTotal = page.locator('p.text-2xl.font-semibold');
  await expect(summaryTotal).toHaveText('£42.00');

  await page.getByRole('button', { name: /Increase quantity/ }).first().click();
  await expect(summaryTotal).toHaveText('£60.00');
  await expect(page.getByText('3 items')).toBeVisible();
});
