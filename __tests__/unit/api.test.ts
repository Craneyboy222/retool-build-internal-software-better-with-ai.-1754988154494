import request from 'supertest';
import app from '../app';
describe('API Endpoints', () => {
  it('should get user data', async () => {
    const res = await request(app).get('/api/users/1');
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('id');
  });
  it('should create a new tool', async () => {
    const res = await request(app).post('/api/tools').send({ name: 'New Tool' });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('id');
  });
});