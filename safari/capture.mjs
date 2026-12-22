import assert from "node:assert/strict";
import { once } from "node:events";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { Browser, Builder, By, until } from "selenium-webdriver";
import { viewport } from "../browser-tests/viewport.mjs";

const page = await readFile(new URL("../fixtures/plan.html", import.meta.url));
const server = createServer((_request, response) => {
  response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  response.end(page);
});

server.listen(0, "127.0.0.1");
try {
  await once(server, "listening");
  const driver = await new Builder().forBrowser(Browser.SAFARI).build();
  try {
    const capabilities = await driver.getCapabilities();
    console.log(`Capturing with ${capabilities.getBrowserName()} ${capabilities.getBrowserVersion()}`);
    await driver.get(`http://127.0.0.1:${server.address().port}/`);
    const window = driver.manage().window();
    const readViewport = () => driver.executeScript("return { width: innerWidth, height: innerHeight }");
    const chrome = await window.getRect();
    const actual = await readViewport();
    await window.setRect({
      width: viewport.width + chrome.width - actual.width,
      height: viewport.height + chrome.height - actual.height,
    });
    assert.deepEqual(await readViewport(), viewport);
    const heading = await driver.wait(until.elementLocated(By.id("plan")), 5000);
    await driver.wait(until.elementTextIs(heading, "Team plan"), 5000);
    await driver.wait(until.elementIsVisible(heading), 5000);

    await mkdir("artifacts/browsers/safari/pricing", { recursive: true });
    await writeFile("artifacts/browsers/safari/pricing/team-plan.png", await driver.takeScreenshot(), "base64");
  } finally {
    await driver.quit();
  }
} finally {
  server.close();
}
