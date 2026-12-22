const runners = { linux: "ubuntu-24.04", macos: "macos-15", windows: "windows-2025" };
const browsers = { chrome: "Chrome", edge: "Edge", firefox: "Firefox", safari: "Safari" };
const platforms = { linux: "Linux", macos: "macOS", windows: "Windows" };
const [selectedBrowser = "all", selectedPlatform = "recommended"] = process.argv.slice(2);

if (selectedBrowser !== "all" && !Object.hasOwn(browsers, selectedBrowser)) {
  throw new Error(`Unknown browser: ${selectedBrowser}`);
}
if (!["all", "recommended", ...Object.keys(runners)].includes(selectedPlatform)) {
  throw new Error(`Unknown platform: ${selectedPlatform}`);
}

const include = [];
for (const [browser, displayName] of Object.entries(browsers)) {
  if (selectedBrowser !== "all" && selectedBrowser !== browser) continue;
  const supported = browser === "safari" ? ["macos"] : Object.keys(runners);
  const requested = selectedPlatform === "all" ? supported :
    selectedPlatform === "recommended" ? [supported[0]] : [selectedPlatform];
  for (const platform of requested) {
    if (!supported.includes(platform)) continue;
    include.push({ browser, platform, runner: runners[platform], title: `${displayName} on ${platforms[platform]}` });
  }
}

if (!include.length) throw new Error("Safari requires macOS. Choose macOS or select another browser.");
console.log(JSON.stringify({ include }));
