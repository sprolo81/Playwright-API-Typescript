import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

const apiBaseUrl = process.env.API_BASE_URL;

if (!apiBaseUrl) {
  throw new Error('API_BASE_URL must be set in .env or GitHub Actions secrets');
}

export default defineConfig({
  testDir: './tests',
  timeout: 30_000,
  fullyParallel: true,
  reporter: [
    ['list'],
    ['allure-playwright'],
    ['html', { outputFolder: 'playwright-report', open: 'never' }],
  ],
  use: {
    baseURL: apiBaseUrl,
    trace: 'retain-on-failure',
  },
});