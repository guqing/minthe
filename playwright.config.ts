import { defineConfig, devices } from "@playwright/test"

export const PARITY_PORT = 3100
export const DOCS_PORT = 3101

export default defineConfig({
  testDir: "./apps/parity/e2e",
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 1 : 0,
  workers: 2,
  timeout: 60_000,
  reporter: [["list"], ["html", { open: "never" }]],
  snapshotPathTemplate: "{testDir}/__screenshots__/{platform}/{arg}{ext}",
  expect: {
    timeout: 10_000,
    toHaveScreenshot: {
      animations: "disabled",
      caret: "hide",
      scale: "css",
      maxDiffPixelRatio: 0.002,
    },
  },
  use: {
    baseURL: `http://127.0.0.1:${PARITY_PORT}`,
    viewport: { width: 1440, height: 900 },
    colorScheme: "light",
    trace: "retain-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1440, height: 900 },
      },
    },
  ],
  webServer: [
    {
      command:
        "pnpm --filter @minthe-ui/parity build && pnpm --filter @minthe-ui/parity start",
      url: `http://127.0.0.1:${PARITY_PORT}/editor`,
      reuseExistingServer: !process.env.CI,
      timeout: 240_000,
    },
    {
      command: `PORT=${DOCS_PORT} pnpm --filter @minthe-ui/docs dev`,
      url: `http://127.0.0.1:${DOCS_PORT}/docs/components/button`,
      reuseExistingServer: !process.env.CI,
      timeout: 240_000,
    },
  ],
})
