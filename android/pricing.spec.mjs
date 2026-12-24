import { mkdir } from "node:fs/promises";
import { $, browser, expect } from "@wdio/globals";

it("captures the team plan on Chrome for Android", async () => {
  await browser.url("/");
  const heading = $("#plan");
  await expect(heading).toBeDisplayed();
  await expect(heading).toHaveText("Team plan");

  await mkdir("../artifacts/android", { recursive: true });
  await browser.saveScreenshot("../artifacts/android/team-plan.png");
});
