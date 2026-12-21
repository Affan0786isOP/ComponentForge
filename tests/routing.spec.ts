import { test, expect } from "@playwright/test";
test("agent links point to the selected revision", async ({
  page,
  request,
}) => {
  await page.goto("/#bklit/line-chart");
  const panel = page.locator(".explorer .agent-links");
  await panel.locator("summary").click();
  const endpoint = await panel
    .getByText("JSON", { exact: true })
    .getAttribute("href");
  expect(endpoint).toBe("/api/v1/components/bklit/line-chart.json");
  const meta = await (await request.get(endpoint!)).json();
  await expect(panel.locator(".revision")).toContainText(meta.revision);
  expect((await request.get(meta.source)).ok()).toBeTruthy();
  for (const url of [
    "/llms.txt",
    "/agents/index.html",
    "/api/v1/routes.json",
    "/api/v1/providers/lucide/a.json",
    "/api/v1/components/theme-switcher.md",
  ])
    expect((await request.get(url)).ok()).toBeTruthy();
});
