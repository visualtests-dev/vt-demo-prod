import { once } from "node:events";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";

const android = process.env.MOBILE_BROWSER === "android";
const iosDriverPort = Number(process.env.IOS_WEBDRIVER_PORT);
const appUrl = process.env.VISUAL_BASE_URL;
const fixturePort = 4173;
let fixtureServer;

export const config = {
  runner: "local",
  specs: ["./pricing.spec.mjs"],
  maxInstances: 1,
  hostname: "127.0.0.1",
  port: android ? 4723 : iosDriverPort,
  baseUrl: appUrl ?? `http://${android ? "10.0.2.2" : "127.0.0.1"}:${fixturePort}`,
  capabilities: [
    android
      ? {
          platformName: "Android",
          browserName: "Chrome",
          "appium:automationName": "UiAutomator2",
        }
      : {
          platformName: "ios",
          browserName: "Safari",
          "wdio:enforceWebDriverClassic": true,
          "safari:useSimulator": true,
          "safari:deviceUDID": process.env.IOS_SIMULATOR_UDID,
        },
  ],
  services: android
    ? [["appium", { args: { address: "127.0.0.1", allowInsecure: "uiautomator2:chromedriver_autodownload" } }]]
    : [],
  framework: "mocha",
  reporters: ["spec"],
  mochaOpts: { timeout: android ? 30_000 : 90_000 },
  waitforTimeout: 10_000,
  connectionRetryCount: 0,
  logLevel: android ? "warn" : "info",

  // The example supplies one static page. Set VISUAL_BASE_URL to test your running app.
  async onPrepare() {
    if (appUrl) return;
    const html = await readFile(new URL("../fixtures/plan.html", import.meta.url));
    fixtureServer = createServer((_request, response) => {
      response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      response.end(html);
    });
    fixtureServer.listen(fixturePort, "127.0.0.1");
    await once(fixtureServer, "listening");
  },
  onComplete() {
    if (fixtureServer) return new Promise((resolve) => fixtureServer.close(resolve));
  },
};
