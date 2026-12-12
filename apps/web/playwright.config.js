import { defineConfig } from "@playwright/test";
import { existsSync } from "node:fs";
import { env } from "node:process";

const baseURL = "http://127.0.0.1:4173";
const executablePath =
  env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH ||
  (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined);

export default defineConfig({
  testDir: "./e2e",
  webServer: {
    command: "npm run preview -- --host 127.0.0.1 --port 4173 --strictPort",
    gracefulShutdown: { signal: "SIGINT", timeout: 3000 },
    url: baseURL,
  },
  use: { baseURL, launchOptions: { executablePath } },
});
