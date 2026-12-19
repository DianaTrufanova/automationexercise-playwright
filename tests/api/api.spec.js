const { test, expect } = require('../../fixtures/base');
const { parseBody } = require('../../utils/apiHelpers');

test.describe('API: products and brands @api', () => {
  test('GET productsList returns a non-empty list', async ({ request }) => {
    const body = await parseBody(await request.get('/api/productsList'));
    expect(body.responseCode).toBe(200);
    expect(body.products.length).toBeGreaterThan(0);
  });

  test('POST productsList is not supported (405)', async ({ request }) => {
    const body = await parseBody(await request.post('/api/productsList'));
    expect(body.responseCode).toBe(405);
    expect(body.message).toContain('This request method is not supported');
  });

  test('GET brandsList returns a non-empty list', async ({ request }) => {
    const body = await parseBody(await request.get('/api/brandsList'));
    expect(body.responseCode).toBe(200);
    expect(body.brands.length).toBeGreaterThan(0);
  });

  test('PUT brandsList is not supported (405)', async ({ request }) => {
    const body = await parseBody(await request.put('/api/brandsList'));
    expect(body.responseCode).toBe(405);
    expect(body.message).toContain('This request method is not supported');
  });
});

test.describe('API: search @api', () => {
  for (const term of ['top', 'tshirt', 'jean']) {
    test(`POST searchProduct "${term}" returns results`, async ({ request }) => {
      const body = await parseBody(
        await request.post('/api/searchProduct', { form: { search_product: term } })
      );
      expect(body.responseCode).toBe(200);
      expect(body.products.length).toBeGreaterThan(0);
    });
  }

  test('POST searchProduct without the parameter returns 400', async ({ request }) => {
    const body = await parseBody(await request.post('/api/searchProduct'));
    expect(body.responseCode).toBe(400);
    expect(body.message).toContain('search_product parameter is missing');
  });
});

test.describe('API: login verification @api', () => {
  test('POST verifyLogin with valid credentials returns "User exists!"', async ({ request, user }) => {
    const body = await parseBody(
      await request.post('/api/verifyLogin', {
        form: { email: user.email, password: user.password },
      })
    );
    expect(body.responseCode).toBe(200);
    expect(body.message).toBe('User exists!');
  });

  test('POST verifyLogin without email returns 400', async ({ request }) => {
    const body = await parseBody(
      await request.post('/api/verifyLogin', { form: { password: 'whatever' } })
    );
    expect(body.responseCode).toBe(400);
    expect(body.message).toContain('email or password parameter is missing');
  });

  test('DELETE verifyLogin is not supported (405)', async ({ request }) => {
    const body = await parseBody(await request.delete('/api/verifyLogin'));
    expect(body.responseCode).toBe(405);
  });

  test('POST verifyLogin with invalid credentials returns 404', async ({ request }) => {
    const body = await parseBody(
      await request.post('/api/verifyLogin', {
        form: { email: 'nouser@example.com', password: 'wrong' },
      })
    );
    expect(body.responseCode).toBe(404);
    expect(body.message).toBe('User not found!');
  });
});

test.describe('API: user account @api', () => {
  test('GET getUserDetailByEmail returns the created user', async ({ request, user }) => {
    const body = await parseBody(
      await request.get('/api/getUserDetailByEmail', { params: { email: user.email } })
    );
    expect(body.responseCode).toBe(200);
    expect(body.user.email).toBe(user.email);
    expect(body.user.name).toBe(user.name);
  });

  test('PUT updateAccount changes user data', async ({ request, user }) => {
    const body = await parseBody(
      await request.put('/api/updateAccount', {
        form: { ...user, city: 'Updated City' },
      })
    );
    expect(body.responseCode).toBe(200);
    expect(body.message).toBe('User updated!');

    const details = await parseBody(
      await request.get('/api/getUserDetailByEmail', { params: { email: user.email } })
    );
    expect(details.user.city).toBe('Updated City');
  });
});