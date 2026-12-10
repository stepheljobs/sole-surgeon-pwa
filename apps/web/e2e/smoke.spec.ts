import { expect, test } from '@playwright/test';

test('order page loads at 390 px wide without horizontal scrolling', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { level: 1, name: 'Hello there!' })).toBeVisible();
  await expect(page.getByPlaceholder('ID / Product name')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Product list' })).toBeVisible();

  const viewport = page.viewportSize();
  expect(viewport?.width).toBe(390);
  const overflows = await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth);
  expect(overflows).toBe(false);
});
