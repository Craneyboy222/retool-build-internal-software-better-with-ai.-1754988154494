
import request from 'supertest';
import app from '../src/app';
import { connectToDatabase } from '../src/database';

describe('API Integration Tests', () => {
  beforeAll(async () => {
    await connectToDatabase();
  });

  test('GET /api/users should return all users', async () => {
    const response = await request(app).get('/api/users');
    expect(response.status).toBe(200);
    expect(Array.isArray(response.body)).toBe(true);
  });

  test('POST /api/users should create a new user', async () => {
    const response = await request(app)
      .post('/api/users')
      .send({ name: 'New User', email: 'new@example.com' });
    expect(response.status).toBe(201);
    expect(response.body).toHaveProperty('id');
  });

  test('PUT /api/users/:id should update an existing user', async () => {
    const response = await request(app)
      .put('/api/users/1')
      .send({ name: 'Updated Name' });
    expect(response.status).toBe(200);
    expect(response.body.name).toBe('Updated Name');
  });

  test('DELETE /api/users/:id should delete a user', async () => {
    const response = await request(app).delete('/api/users/1');
    expect(response.status).toBe(204);
  });
});
