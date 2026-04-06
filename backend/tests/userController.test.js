import request from 'supertest';
import { app } from '../server.js';
import mongoose from 'mongoose';

describe('User Controller API', () => {
  beforeAll(async () => {
    // We could connect to a test DB here if needed
  });

  afterAll(async () => {
    await mongoose.connection.close();
  });

  it('should have a login endpoint', async () => {
    const res = await request(app).post('/api/login').send({
      email: 'test@test.com',
      password: 'password',
    });
    // We expect 401 because the user doesn't exist, but it shows the route exists
    expect(res.statusCode).not.toBe(404);
  });

  it('should have a register endpoint', async () => {
    const res = await request(app).post('/api/register').send({
      name: 'Test User',
      email: 'test@test.com',
      password: 'password',
    });
    expect(res.statusCode).not.toBe(404);
  });
});
