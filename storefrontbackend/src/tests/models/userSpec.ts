import { User, UserStore } from '../../models/user';
import Client from '../../database';

const store = new UserStore();

describe("User Model", () => {
  beforeAll(async () => {
    const conn = await Client.connect();
    await conn.query('TRUNCATE users, products, orders, order_products RESTART IDENTITY CASCADE;');
    conn.release();
  });
  it('should have an index method', () => {
    expect(store.index).toBeDefined();
  });

  it('should have a show method', () => {
    expect(store.show).toBeDefined();
  });

  it('should have a create method', () => {
    expect(store.create).toBeDefined();
  });

  it('should have an authenticate method', () => {
    expect(store.authenticate).toBeDefined();
  });

  it('should have a delete method', () => {
    expect(store.delete).toBeDefined();
  });

  it('create method should add a user', async () => {
    const result = await store.create({
      username: 'testuser',
      firstname: 'test',
      lastname: 'user',
      password: 'password123'
    });
    // @ts-ignore
    expect(result.username).toEqual('testuser');
    expect(result.firstname).toEqual('test');
    expect(result.lastname).toEqual('user');
  });

  it('index method should return a list of users', async () => {
    const result = await store.index();
    expect(result.length).toBeGreaterThan(0);
  });

  it('show method should return the correct user', async () => {
    const result = await store.index();
    const user = await store.show(result[0].id?.toString() as string);
    expect(user.username).toEqual('testuser');
  });

  it('authenticate method should return the user if valid', async () => {
    const result = await store.authenticate('testuser', 'password123');
    expect(result).not.toBeNull();
    if(result) {
      expect(result.username).toEqual('testuser');
    }
  });

  it('delete method should remove the user', async () => {
    const users = await store.index();
    const userId = users[0].id?.toString() as string;
    await store.delete(userId);
    const result = await store.show(userId);
    expect(result).toBeUndefined();
  });
});
