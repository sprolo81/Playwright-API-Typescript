import { defineConfig } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

const apiBaseUrl = process.env.API_BASE_URL;

if (!apiBaseUrl) {
  throw new Error('API_BASE_URL is missing. Define it in your .env file or CI environment.');
}

const extraHTTPHeaders: Record<string, string> = {
  Accept: 'application/json',
};

if (process.env.API_TOKEN) {
  extraHTTPHeaders.Authorization = `Bearer ${process.env.API_TOKEN}`;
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
    extraHTTPHeaders,
    trace: 'retain-on-failure',
  },
});