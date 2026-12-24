import { defineConfig } from "@playwright/test";
const baseURL = "http://127.0.0.1:3178";
export default defineConfig({
  testDir: "tests",
  use: {
    baseURL,
    reducedMotion: "reduce",
    channel: process.env.PW_CHANNEL || undefined,
  },
  webServer: { command: "npm run start -- -H 127.0.0.1 -p 3178", url: baseURL },
  reporter: "list",
  timeout: 20000,
});
