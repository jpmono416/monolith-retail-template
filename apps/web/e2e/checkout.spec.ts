import { test, expect } from '@playwright/test';

test('visitor can complete mock checkout from basket', async ({ page }) => {
  await page.route('**/api/checkout/mock-order', async (route) => {
    await route.fulfill({
      status: 201,
      contentType: 'application/json',
      body: JSON.stringify({
        orderId: 'MOCK-TEST-1',
        email: 'shopper@example.com',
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

  await page.getByLabel('Email address').fill('shopper@example.com');
  await page.getByRole('button', { name: 'Place mock order' }).click();

  await expect(page.getByText('Mock checkout complete')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Order MOCK-TEST-1' })).toBeVisible();

  await page.getByRole('button', { name: 'Continue shopping' }).click();
  await expect(page.getByText('Your basket is empty')).toBeVisible();
});
