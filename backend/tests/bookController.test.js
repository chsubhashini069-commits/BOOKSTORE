import request from 'supertest';
import { app } from '../server.js';
import mongoose from 'mongoose';

describe('Books API', () => {
  afterAll(async () => {
    await mongoose.connection.close();
  });

  it('GET /api/books - should return books array and pagination', async () => {
    const res = await request(app).get('/api/books');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('books');
    expect(res.body).toHaveProperty('page');
    expect(res.body).toHaveProperty('pages');
    expect(Array.isArray(res.body.books)).toBe(true);
  });

  it('GET /api/books?keyword=gatsby - should filter books by keyword', async () => {
    const res = await request(app).get('/api/books?keyword=gatsby');
    expect(res.statusCode).toBe(200);
    expect(res.body).toHaveProperty('books');
  });

  it('GET /api/books/top - should return top rated books', async () => {
    const res = await request(app).get('/api/books/top');
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  it('GET /api/books/:id - should return 404 for invalid id', async () => {
    const res = await request(app).get(
      '/api/books/000000000000000000000000'
    );
    expect(res.statusCode).toBe(404);
  });

  it('POST /api/books - should require auth (admin)', async () => {
    const res = await request(app).post('/api/books');
    expect(res.statusCode).toBe(401);
  });

  it('DELETE /api/books/:id - should require auth (admin)', async () => {
    const res = await request(app).delete(
      '/api/books/000000000000000000000000'
    );
    expect(res.statusCode).toBe(401);
  });
});
