import { test, expect } from "@playwright/test";
test("provider deep link and bounded icon list", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 720 });
  await page.goto("/#lucide/arrow-right");
  await expect(
    page.getByRole("link", { name: "arrow-right", exact: true }),
  ).toBeVisible();
  await page.getByLabel("Search provider").clear();
  await expect(page.locator(".entry")).toHaveCount(14);
  await page.getByLabel("Provider", { exact: true }).selectOption("shadcn");
  await expect(page.getByText("Original source files")).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
});
