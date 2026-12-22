import { expect, test } from "@playwright/test";
import { screenshot } from "@visualtests/playwright";

test("captures the team plan page", async ({ page }, testInfo) => {
  await page.goto(new URL("../fixtures/plan.html", import.meta.url).href);
  await expect(page.getByRole("heading", { name: "Team plan" })).toBeVisible();
  await screenshot(page, "pricing/team-plan", { testInfo });
});
