import supertest from 'supertest';
import app from '../../server';

const request = supertest(app);

describe('Dashboard Endpoint', () => {
  it('GET /products-in-orders should return 200', async () => {
    const response = await request.get('/products-in-orders');
    expect(response.status).toBe(200);
  });
});
