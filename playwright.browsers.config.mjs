import { defineConfig } from "@playwright/test";
import { viewport } from "./browser-tests/viewport.mjs";

export default defineConfig({
  testDir: "./browser-tests",
  outputDir: "./artifacts/browsers",
  preserveOutput: "always",
  use: { viewport, trace: "retain-on-failure" },
  projects: [
    { name: "chrome", use: { browserName: "chromium", channel: "chrome" } },
    { name: "edge", use: { browserName: "chromium", channel: "msedge" } },
    { name: "firefox", use: { browserName: "firefox" } },
  ],
});
