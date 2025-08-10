// Playwright skeleton (add config as needed)
import { test, expect } from "@playwright/test";
test("home has hero", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("text=Преміум поліграфія")).toBeVisible();
});
