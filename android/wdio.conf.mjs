import { once } from "node:events";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";

const appUrl = process.env.VISUAL_BASE_URL;
const fixturePort = 4173;
let fixtureServer;

export const config = {
  runner: "local",
  specs: ["./pricing.spec.mjs"],
  maxInstances: 1,
  hostname: "127.0.0.1",
  port: 4723,
  baseUrl: appUrl ?? `http://10.0.2.2:${fixturePort}`,
  capabilities: [
    {
      platformName: "Android",
      browserName: "Chrome",
      "appium:automationName": "UiAutomator2",
      "wdio:enforceWebDriverClassic": true,
    },
  ],
  services: [
    [
      "appium",
      {
        args: {
          address: "127.0.0.1",
          // Match ChromeDriver to the Chrome version in the Android system image.
          allowInsecure: "uiautomator2:chromedriver_autodownload",
        },
      },
    ],
  ],
  framework: "mocha",
  reporters: ["spec"],
  mochaOpts: { timeout: 30_000 },
  waitforTimeout: 10_000,
  connectionRetryCount: 0,
  logLevel: "warn",

  // Serve the example pricing page when no app URL is provided.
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
