import request from 'supertest';
import { app } from '../server.js';
import mongoose from 'mongoose';

describe('Orders API', () => {
  afterAll(async () => {
    await mongoose.connection.close();
  });

  it('POST /api/orders - should require auth', async () => {
    const res = await request(app).post('/api/orders').send({
      orderItems: [],
      shippingAddress: {},
      paymentMethod: 'PayPal',
      totalPrice: 0,
    });
    expect(res.statusCode).toBe(401);
  });

  it('GET /api/orders - should require admin auth', async () => {
    const res = await request(app).get('/api/orders');
    expect(res.statusCode).toBe(401);
  });

  it('GET /api/orders/mine - should require auth', async () => {
    const res = await request(app).get('/api/orders/mine');
    expect(res.statusCode).toBe(401);
  });

  it('GET /api/orders/:id - should require auth', async () => {
    const res = await request(app).get(
      '/api/orders/000000000000000000000000'
    );
    expect(res.statusCode).toBe(401);
  });
});
