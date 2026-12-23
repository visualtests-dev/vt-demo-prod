import { once } from "node:events";
import { createServer } from "node:http";
import { renderScreen, screens } from "../fixtures/mobile-suite.mjs";

const android = process.env.MOBILE_BROWSER === "android";
const appUrl = process.env.VISUAL_BASE_URL;
const fixturePort = 4173;
let fixtureServer;

export const config = {
  runner: "local",
  specs: ["./suite.spec.mjs"],
  maxInstances: 1,
  ...(android ? { hostname: "127.0.0.1", port: 4723 } : {}),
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
  mochaOpts: { timeout: 120_000 },
  specFileRetries: 1,
  waitforTimeout: 10_000,
  connectionRetryCount: 0,
  logLevel: "warn",

  beforeSession() {
    console.log("Safari session starting");
  },

  async onPrepare() {
    if (appUrl) return;
    const pages = new Map(screens.map((screen) => [`/suite/${screen.id}`, screen]));
    fixtureServer = createServer((request, response) => {
      const url = new URL(request.url, "http://localhost");
      const screen = pages.get(url.pathname);
      const theme = url.searchParams.get("theme");
      if (!screen || (theme !== "light" && theme !== "dark")) {
        response.writeHead(404).end();
        return;
      }
      response.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      response.end(renderScreen(screen, theme, url.searchParams.get("expanded") === "true"));
    });
    fixtureServer.listen(fixturePort, "127.0.0.1");
    await once(fixtureServer, "listening");
  },
  onComplete() {
    if (fixtureServer) return new Promise((resolve) => fixtureServer.close(resolve));
  },
};
