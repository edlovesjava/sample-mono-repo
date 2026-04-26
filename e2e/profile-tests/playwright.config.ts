import { defineConfig, devices } from "@playwright/test";

const UI_URL = process.env.UI_URL ?? "http://localhost:5173";

export default defineConfig({
  testDir: "./tests",
  timeout: 30_000,
  fullyParallel: true,
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL: UI_URL,
    trace: "on-first-retry",
  },
  projects: [
    { name: "chromium", use: { ...devices["Desktop Chrome"] } },
  ],
  webServer: process.env.CI
    ? undefined
    : [
        {
          command: "pnpm --filter @profile/api dev",
          url: "http://localhost:4000/health",
          reuseExistingServer: true,
          timeout: 30_000,
        },
        {
          command: "pnpm --filter @profile/ui dev",
          url: UI_URL,
          reuseExistingServer: true,
          timeout: 30_000,
        },
      ],
});
