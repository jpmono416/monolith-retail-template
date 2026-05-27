import { test, expect } from '@playwright/test';

test('mobile visitor can browse homepage and catalogue', async ({ page }) => {
  await page.goto('/');

  await expect(
    page.getByRole('heading', { name: 'The Enchanted Labyrinth', level: 1 }),
  ).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Shop catalogue' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Catalogue' })).toBeVisible();
});

test('mobile visitor can add to basket and complete mock checkout', async ({ page }) => {
  await page.route('**/api/checkout/mock-order', async (route) => {
    await route.fulfill({
      status: 201,
      contentType: 'application/json',
      body: JSON.stringify({
        orderId: 'MOCK-MOBILE-1',
        email: 'mobile@example.com',
        itemCount: 1,
        totalPence: 1800,
        totalLabel: '£18.00',
        items: [
          {
            productId: 'amethyst-pendant',
            name: 'Amethyst Crystal Pendant',
            quantity: 1,
            unitPricePence: 1800,
            lineTotalPence: 1800,
          },
        ],
      }),
    });
  });

  await page.goto('/');
  await page.getByRole('button', { name: 'Add to basket' }).first().click();
  await page.getByRole('link', { name: 'Basket (1)' }).click();

  await expect(page.getByRole('heading', { name: 'Your basket' })).toBeVisible();
  await page.getByLabel('Email address').fill('mobile@example.com');
  await page.getByRole('button', { name: 'Place mock order' }).click();

  await expect(page.getByText('Mock checkout complete')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Order MOCK-MOBILE-1' })).toBeVisible();
});
