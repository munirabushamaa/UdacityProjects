import { Order, OrderStore } from '../../models/order';
import { UserStore } from '../../models/user';
import { ProductStore } from '../../models/product';
import Client from '../../database';

const store = new OrderStore();
const userStore = new UserStore();
const productStore = new ProductStore();

describe("Order Model", () => {
  let userId: number;
  let productId: number;
  let orderId: number;

  beforeAll(async () => {
    const conn = await Client.connect();
    await conn.query('TRUNCATE users, products, orders, order_products RESTART IDENTITY CASCADE;');
    conn.release();

    const user = await userStore.create({
      username: 'order_test_user',
      password: 'password123'
    });
    userId = user.id as number;

    const product = await productStore.create({
      name: 'Order Test Product',
      price: 150
    });
    productId = product.id as number;
  });

  afterAll(async () => {
    // Delete added product
    await productStore.delete(productId.toString());
    // Delete user
    await userStore.delete(userId.toString());
  });

  it('should have an index method', () => {
    expect(store.index).toBeDefined();
  });

  it('create method should add an order', async () => {
    const result = await store.create({
      status: 'active',
      user_id: userId
    });
    orderId = result.id as number;
    expect(result.status).toEqual('active');
    expect(result.user_id).toEqual(userId.toString() as unknown as number);
  });

  it('index method should return a list of orders', async () => {
    const result = await store.index();
    expect(result.length).toBeGreaterThan(0);
  });

  it('show method should return the correct order', async () => {
    const result = await store.show(orderId.toString());
    expect(result.status).toEqual('active');
  });

  it('addProduct method should add a product to the order', async () => {
    const result = await store.addProduct(5, orderId.toString(), productId.toString());
    expect(result).toBeDefined();
    // @ts-ignore
    expect(result.quantity).toEqual(5);
  });

  it('delete method should remove the order', async () => {
    await store.delete(orderId.toString());
    const result = await store.show(orderId.toString());
    expect(result).toBeUndefined();
  });
});
