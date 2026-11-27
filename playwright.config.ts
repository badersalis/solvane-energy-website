import { defineConfig, devices } from "@playwright/test";

// Runs against the static export in out/ (run `npm run build` first).
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  retries: 0,
  reporter: [["list"]],
  use: { baseURL: "http://localhost:4174", trace: "retain-on-failure" },
  webServer: {
    command: "node scripts/serve.mjs 4174",
    url: "http://localhost:4174/en/",
    reuseExistingServer: true,
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1440, height: 900 } } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
});
