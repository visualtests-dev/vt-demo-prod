import { mkdir, readdir } from "node:fs/promises";
import { $, browser, expect } from "@wdio/globals";
import { screens } from "../fixtures/mobile-suite.mjs";

const output = "../artifacts/mobile-suite";

before(async () => {
  await mkdir(output, { recursive: true });
});

for (const screen of screens) {
  it(`captures the ${screen.title} page in both themes`, async () => {
    const capture = (state) => browser.saveScreenshot(`${output}/${screen.id}-${state}.png`);

    await browser.url(`/suite/${screen.id}`);
    await expect($("h1")).toHaveText(screen.title);
    await expect($(".summary")).toBeDisplayed();
    await capture("light");

    await $("summary").click();
    const details = $("#details-content");
    await expect(details).toBeDisplayed();
    await capture("light-expanded");

    await $("#theme").click();
    await expect($("html")).toHaveAttribute("data-theme", "dark");
    await capture("dark-expanded");

    await $("summary").click();
    await expect(details).not.toBeDisplayed();
    await capture("dark");
  });
}

after(async () => {
  if ((await readdir(output)).length !== screens.length * 4) {
    throw new Error("The suite did not save all four screenshots for every screen");
  }
});
