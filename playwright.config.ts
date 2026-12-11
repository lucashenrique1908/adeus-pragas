import { defineConfig, devices } from "@playwright/test";

const production = process.env.PLAYWRIGHT_PRODUCTION === "1";
const externalServer = process.env.PLAYWRIGHT_EXTERNAL_SERVER === "1";

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  outputDir: "test-results/local",
  reporter: "list",
  use: {
    ...devices["Desktop Chrome"],
    channel: "chrome",
    baseURL: "http://localhost:3000",
    locale: "pt-PT",
  },
  ...(externalServer
    ? {}
    : {
        webServer: {
          command: production
            ? "npm run start -- --hostname localhost"
            : "npm run dev -- --hostname localhost",
          url: "http://localhost:3000",
          reuseExistingServer: !production && !process.env.CI,
          timeout: 120_000,
        },
      }),
});
