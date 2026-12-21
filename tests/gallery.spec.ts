import { test, expect } from '@playwright/test';
test('browse and exercise the registry at mobile width', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('button', { name: /switch to/i }).click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.getByText('Compact', { exact: true }).click();
  await expect(page.locator('header')).toHaveAttribute(
    'data-navbar-compact',
    'false',
  );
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
