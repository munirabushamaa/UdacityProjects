import request from 'supertest';
import app from '../app';

describe('GET /api/images', () => {
  it('returns a resized image when valid parameters are provided', async () => {
    const response = await request(app)
      .get('/api/images')
      .query({ filename: 'fjord.jpg', width: '150', height: '150' });

    expect(response.status).toBe(200);
    expect(response.headers['content-type']).toContain('image/jpeg');
    expect(response.body.length).toBeGreaterThan(0);
  });

  it('returns 400 when required parameters are missing', async () => {
    const response = await request(app).get('/api/images');
    expect(response.status).toBe(400);
  });

  it('returns 400 when width or height are invalid', async () => {
    const response = await request(app)
      .get('/api/images')
      .query({ filename: 'fjord.jpg', width: '0', height: '-5' });

    expect(response.status).toBe(400);
  });
});
