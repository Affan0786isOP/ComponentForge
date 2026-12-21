import { test, expect } from "@playwright/test";
import { PNG } from "pngjs";
import AxeBuilder from "@axe-core/playwright";
import providers from "../registry/providers.json" with { type: "json" };
test("all approved provider fixtures render inside sandbox", async ({
  page,
  browserName,
}) => {
  test.setTimeout(240000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const p of providers) {
    await page.goto("/?fixture=" + p.id + "#" + p.id + "/" + p.items[0]);

    const preview = page.frameLocator("iframe");
    try {
      await expect(preview.locator("#app > *").first(), p.id).toBeAttached({
        timeout: 15000,
      });
      if (p.id === "r3f") {
        await preview.getByRole("button", { name: "Start 3D preview" }).click();
        await expect(
          preview
            .locator("canvas")
            .or(preview.getByText("WebGL 2 unavailable on this device")),
        ).toBeVisible({ timeout: 45000 });
      }
    } catch (error) {
      errors.push(p.id + " failed " + String(error));
    }
  }
  expect(errors).toEqual([]);
});
test("isolated preview themes, focus, reduced motion and visual regression", async ({
  page,
}) => {
  await page.goto("/#shadcn/button");
  const frame = page.frameLocator("iframe");
  const save = frame.getByRole("button", { name: "Save changes" });
  await expect(save).toBeVisible();
  await save.focus();
  await page.keyboard.press("Enter");
  await expect(frame.getByText("Saved")).toBeVisible();
  await page.getByRole("button", { name: "Mobile" }).click();
  await page.getByRole("button", { name: "Reduced motion" }).click();
  await expect(page.locator("iframe")).toHaveAttribute(
    "sandbox",
    "allow-scripts",
  );
  await expect(frame.getByRole("button")).toBeVisible();
  const shot = async () =>
    PNG.sync.read(await page.locator("iframe").screenshot({ scale: "css" }));
  const light = await shot();
  expect(light.width).toBe(320);
  expect(
    Array.from(light.data.slice(4 * 320 * 24 + 96, 4 * 320 * 24 + 99)),
  ).toEqual([245, 246, 252]);
  await page.getByRole("button", { name: "Dark mode" }).click();
  await expect(frame.locator("body")).toHaveCSS(
    "background-color",
    "rgb(22, 25, 35)",
  );
  const dark = await shot();
  expect(
    Array.from(dark.data.slice(4 * 320 * 24 + 96, 4 * 320 * 24 + 99)),
  ).toEqual([22, 25, 35]);
  expect(dark.data.equals(light.data)).toBe(false);
  const audit = await new AxeBuilder({ page })
    .include(".filters")
    .withRules(["button-name", "select-name", "label", "color-contrast"])
    .analyze();
  expect(audit.violations.map((v) => v.id)).toEqual([]);
});
