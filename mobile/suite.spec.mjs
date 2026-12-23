import { createHash } from "node:crypto";
import { mkdir, readdir, readFile } from "node:fs/promises";
import { $, browser, expect } from "@wdio/globals";
import { screens } from "../fixtures/mobile-suite.mjs";

const output = "../artifacts/mobile-suite";
const themes = ["light", "dark"];
const disclosures = [false, true];

before(async () => {
  console.log("Safari session ready");
  await mkdir(output, { recursive: true });
});

for (const screen of screens) {
  it(`captures the ${screen.title} page in both themes`, async () => {
    for (const theme of themes) {
      for (const expanded of disclosures) {
        const state = expanded ? "expanded" : "collapsed";
        await browser.url(`/suite/${screen.id}?theme=${theme}&expanded=${expanded}`);
        await expect($("h1")).toHaveText(screen.title);
        await expect($("html")).toHaveAttribute("data-theme", theme);
        await expect($("html")).toHaveAttribute("data-details", state);
        if (expanded) await expect($("#details-content")).toHaveText(screen.details);
        await browser.saveScreenshot(`${output}/${screen.id}-${theme}${expanded ? "-expanded" : ""}.png`);
      }
    }
  });
}

after(async () => {
  const files = (await readdir(output)).sort();
  if (files.length !== screens.length * themes.length * disclosures.length) {
    throw new Error("The suite did not save all four screenshots for every screen");
  }

  const manifest = createHash("sha256");
  for (const filename of files) {
    const image = await readFile(`${output}/${filename}`);
    manifest.update(`${filename} ${createHash("sha256").update(image).digest("hex")}\n`);
  }
  console.log(`Safari captured ${files.length} images. Manifest SHA-256: ${manifest.digest("hex")}`);
});
