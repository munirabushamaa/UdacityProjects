import supertest from 'supertest';
import app from '../../server';
import { UserStore } from '../../models/user';
import Client from '../../database';

const request = supertest(app);
const store = new UserStore();

describe('Users Endpoints', () => {
  let token: string;
  let userId: string;

  beforeAll(async () => {
    const conn = await Client.connect();
    await conn.query('TRUNCATE users, products, orders, order_products RESTART IDENTITY CASCADE;');
    conn.release();
  });

  afterAll(async () => {
    // Cleanup if necessary, though delete endpoint is tested
  });

  it('POST /users should create a user and return a token', async () => {
    const res = await request.post('/users').send({
      username: 'endpoint_user',
      firstname: 'endpoint',
      lastname: 'user',
      password: 'password123'
    });
    expect(res.status).toBe(200);
    token = res.body; // jwt token
    expect(token).toBeDefined();
  });

  it('POST /users/authenticate should authenticate user and return token', async () => {
    const res = await request.post('/users/authenticate').send({
      username: 'endpoint_user',
      password: 'password123'
    });
    expect(res.status).toBe(200);
    expect(res.body).toBeDefined();
  });

  it('GET /users should return 401 if no token provided', async () => {
    const res = await request.get('/users');
    expect(res.status).toBe(401);
  });

  it('GET /users should return list of users with valid token', async () => {
    const res = await request
      .get('/users')
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
    userId = res.body[0].id.toString();
  });

  it('GET /users/:id should return a specific user', async () => {
    const res = await request
      .get(`/users/${userId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
    expect(res.body.username).toBeDefined();
  });

  it('DELETE /users/:id should delete the user', async () => {
    const res = await request
      .delete(`/users/${userId}`)
      .set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(200);
  });
});
