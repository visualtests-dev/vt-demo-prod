import { mkdir } from "node:fs/promises";
import { $, browser, expect } from "@wdio/globals";

it("captures the team plan on a mobile browser", async () => {
  await browser.url("/");
  await expect($("#plan")).toBeDisplayed();
  await expect($("#plan")).toHaveText("Team plan");
  await mkdir("../artifacts/mobile", { recursive: true });
  await browser.saveScreenshot("../artifacts/mobile/team-plan.png");
});
