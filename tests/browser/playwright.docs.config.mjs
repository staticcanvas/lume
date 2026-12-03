import { defineConfig } from '@playwright/test';

const origin = 'http://127.0.0.1:4178';

export default defineConfig({
  testMatch: 'docs-*.e2e.mjs',
  webServer: {
    command:
      'vite preview --outDir public-e2e --base /lume/ --host 127.0.0.1 --port 4178 --strictPort',
    cwd: process.cwd(),
    url: `${origin}/lume/`,
  },
  use: {
    baseURL: origin,
    screenshot: 'only-on-failure',
    trace: 'retain-on-failure',
  },
});
