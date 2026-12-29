import { test, expect, type APIRequestContext } from '@playwright/test';

async function loginAndGetToken(request: APIRequestContext): Promise<string> {
  const email = process.env.AUTH_EMAIL;
  const password = process.env.AUTH_PASSWORD;

  if (!email || !password) {
    throw new Error('AUTH_EMAIL and AUTH_PASSWORD must be set in .env');
  }

  const response = await request.post('/api/v1/auth/login', {
    headers: {
      'Content-Type': 'application/json',
    },
    data: { email, password },
  });

  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/json');

  const body: unknown = await response.json();
  if (
    typeof body !== 'object' ||
    body === null ||
    !('accessToken' in body) ||
    typeof body.accessToken !== 'string' ||
    body.accessToken.length === 0
  ) {
    throw new Error('Login response must include a non-empty "accessToken" string');
  }
  console.log('Token capturado:', body.accessToken);
  return body.accessToken;

}

test('POST /api/v1/auth/login should authenticate successfully', async ({ request }) => {
  const token = await loginAndGetToken(request);
  expect(token).toBeTruthy();
});

test('GET /api/v1/students should return a page of students', async ({ request }) => {
  const token = await loginAndGetToken(request);

  const response = await request.get('/api/v1/students', {
    params: {
      q: '',
      page: 0,
      size: 5,
    },
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const body = await response.json();
  console.log('Estudiantes:', JSON.stringify(body, null, 2));
  expect(response.status()).toBe(200);
  expect(response.headers()['content-type']).toContain('application/json');
});