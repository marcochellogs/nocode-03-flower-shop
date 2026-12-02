import { defineConfig } from "@playwright/test";

// The proofs run against the built app, at phone size. Claude runs them: npm run proof.
// Keys come from .env, like the app's.
try {
  process.loadEnvFile(".env");
} catch {}

const port = process.env.PORT ?? "3100";

export default defineConfig({
  testDir: "proofs",
  workers: 1,
  reporter: "list",
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    viewport: { width: 390, height: 844 },
  },
  webServer: {
    command: `npx next start -p ${port} -H 127.0.0.1`,
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: false,
    timeout: 60_000,
  },
});
