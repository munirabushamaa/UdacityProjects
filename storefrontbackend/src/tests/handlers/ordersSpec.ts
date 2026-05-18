import supertest from 'supertest';
import app from '../../server';
import { UserStore } from '../../models/user';
import { ProductStore } from '../../models/product';
import Client from '../../database';

const request = supertest(app);
const userStore = new UserStore();
const productStore = new ProductStore();

describe('Orders Endpoints', () => {
  let token: string;
  let userId: string;
  let productId: string;
  let orderId: string;

  beforeAll(async () => {
    const conn = await Client.connect();
    await conn.query('TRUNCATE users, products, orders, order_products RESTART IDENTITY CASCADE;');
    conn.release();

    // create user
    const user = await userStore.create({
      username: 'order_endpoint_user',
      password: 'password123'
    });
    userId = user.id?.toString() as string;

    // authenticate to get token
    const authRes = await request.post('/users/authenticate').send({
      username: 'order_endpoint_user',
      password: 'password123'
    });
    token = authRes.body;

    // create product
    const product = await productStore.create({
      name: 'Order Endpoint Product',
      price: 100
    });
    productId = product.id?.toString() as string;
  });

  afterAll(async () => {
    // delete product
    await productStore.delete(productId);
    // delete user
    await userStore.delete(userId);
  });

  it('POST /orders should return 401 without token', async () => {
    const res = await request.post('/orders').send({
      user_id: userId,
      status: 'active'
    });
    expect(res.status).toBe(401);
  });

  it('POST /orders should create order with token', async () => {
    const res = await request
      .post('/orders')
      .set('Authorization', `Bearer ${token}`)
      .send({
        user_id: userId,
        status: 'active'
      });
    expect(res.status).toBe(200);
    orderId = res.body.id.toString();
    expect(res.body.status).toEqual('active');
  });

  it('GET /orders should return list of orders', async () => {
    const res = await request
      .get('/orders')
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('GET /orders/:id should return specific order', async () => {
    const res = await request
      .get(`/orders/${orderId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body.status).toEqual('active');
  });

  it('POST /orders/:id/products should add product to order', async () => {
    const res = await request
      .post(`/orders/${orderId}/products`)
      .set('Authorization', `Bearer ${token}`)
      .send({
        productId: productId,
        quantity: 10
      });
    expect(res.status).toBe(200);
  });

  it('DELETE /orders/:id should delete order', async () => {
    const res = await request
      .delete(`/orders/${orderId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
  });
});
