import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  use: {
    baseURL: 'http://127.0.0.1:4187',
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
    launchOptions: { executablePath: process.env.CHROMIUM_EXECUTABLE },
  },
  webServer: {
    command: 'python3 -m http.server 4187 --bind 127.0.0.1 --directory public',
    url: 'http://127.0.0.1:4187',
  },
});
