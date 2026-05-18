import { Product, ProductStore } from '../../models/product';
import Client from '../../database';

const store = new ProductStore();

describe("Product Model", () => {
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

  it('should have a delete method', () => {
    expect(store.delete).toBeDefined();
  });

  it('create method should add a product', async () => {
    const result = await store.create({
      name: 'Test Product',
      price: 100
    });
    expect(result.name).toEqual('Test Product');
    expect(result.price).toEqual(100);
  });

  it('index method should return a list of products', async () => {
    const result = await store.index();
    expect(result.length).toBeGreaterThan(0);
  });

  it('show method should return the correct product', async () => {
    const products = await store.index();
    const productId = products[0].id?.toString() as string;
    const result = await store.show(productId);
    expect(result.name).toEqual('Test Product');
  });

  it('delete method should remove the product', async () => {
    const products = await store.index();
    const productId = products[0].id?.toString() as string;
    await store.delete(productId);
    const result = await store.show(productId);
    expect(result).toBeUndefined();
  });
});
