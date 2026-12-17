import { defineConfig, devices } from "@playwright/test";

// scripts/verify.sh picks a free port; the default is for running Playwright directly.
const port = process.env.PORT ?? "3100";
const baseURL = `http://localhost:${port}`;

export default defineConfig({
  testDir: "./e2e",
  forbidOnly: !!process.env.CI,
  reporter: "list",
  use: { baseURL, trace: "retain-on-failure" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: {
    // Serves the production build, so run `next build` first.
    command: `node_modules/.bin/next start -p ${port}`,
    url: baseURL,
    reuseExistingServer: false,
    timeout: 60_000,
    // Blank mail credentials override .env files, so tests can never send real email.
    env: { user: "", pass: "", NEXT_TELEMETRY_DISABLED: "1" },
  },
});
