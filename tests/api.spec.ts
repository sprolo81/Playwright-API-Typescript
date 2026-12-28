import { test, expect } from '@playwright/test';

test('POST /api/v1/auth/login should authenticate successfully', async ({ request }) => {
  const email = process.env.AUTH_EMAIL;
  const password = process.env.AUTH_PASSWORD;

  if (!email || !password) {
    throw new Error('AUTH_EMAIL and AUTH_PASSWORD must be set in .env');
  }

  const response = await request.post(
    'https://api-production-0475e4e4.up.railway.app/api/v1/auth/login',
    {
      headers: {
        'Content-Type': 'application/json',
      },
      data: { email, password },
    },
  );

  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/json');
});