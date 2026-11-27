import { defineConfig } from '@playwright/test';
import path from 'path';

// APP_DIR=solution runs the reference tests against the fixed app (npm run test:solution).
const appDir = process.env.APP_DIR || 'app';
const solution = appDir === 'solution';

export default defineConfig({
  testDir: './tests',
  testMatch: solution ? '**/*.reference.ts' : '**/*.spec.ts',
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: 'file:///' + path.resolve(__dirname, appDir).replace(/\\/g, '/') + '/',
    video: process.env.CI ? 'off' : 'on',
    viewport: { width: 1280, height: 720 },
    launchOptions: { slowMo: process.env.CI ? 0 : 250 },
  },
});
