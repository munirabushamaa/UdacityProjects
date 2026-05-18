import supertest from 'supertest';
import app from '../../server';
import { UserStore } from '../../models/user';
import Client from '../../database';

const request = supertest(app);
const userStore = new UserStore();

describe('Products Endpoints', () => {
  let token: string;
  let productId: string;
  let userId: string;

  beforeAll(async () => {
    const conn = await Client.connect();
    await conn.query('TRUNCATE users, products, orders, order_products RESTART IDENTITY CASCADE;');
    conn.release();

    // create user for token
    const user = await userStore.create({
      username: 'product_endpoint_user',
      password: 'password123'
    });
    userId = user.id?.toString() as string;
    
    const authRes = await request.post('/users/authenticate').send({
      username: 'product_endpoint_user',
      password: 'password123'
    });
    token = authRes.body;
  });

  afterAll(async () => {
    await userStore.delete(userId);
  });

  it('POST /products should return 401 without token', async () => {
    const res = await request.post('/products').send({
      name: 'New Product',
      price: 250
    });
    expect(res.status).toBe(401);
  });

  it('POST /products should create a product with valid token', async () => {
    const res = await request
      .post('/products')
      .set('Authorization', `Bearer ${token}`)
      .send({
        name: 'New Product',
        price: 250
      });
    expect(res.status).toBe(200);
    productId = res.body.id.toString();
    expect(res.body.name).toEqual('New Product');
  });

  it('GET /products should return list of products without token', async () => {
    const res = await request.get('/products');
    expect(res.status).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('GET /products/:id should return specific product', async () => {
    const res = await request.get(`/products/${productId}`);
    expect(res.status).toBe(200);
    expect(res.body.name).toEqual('New Product');
  });

  it('DELETE /products/:id should delete product with valid token', async () => {
    const res = await request
      .delete(`/products/${productId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
  });
});
