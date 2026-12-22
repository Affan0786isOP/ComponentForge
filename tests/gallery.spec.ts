import { test, expect } from '@playwright/test';
test('browse and exercise the registry at mobile width', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await expect(page.locator('article')).toHaveCount(1);
  await expect(page.getByRole('heading', { name: 'animated icons' })).toBeVisible();
  await expect(page.locator('i')).toHaveCSS('display', 'inline-grid');
  await page.getByText('Next state').click();
  await expect(page.getByRole('status')).toHaveText('success');
  await page.getByRole('combobox').selectOption('react');
  await page.getByRole('searchbox').fill('spinner');
  await expect(page.locator('code')).toContainText(
    'animated-icons --framework react',
  );
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
});
