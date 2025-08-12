import request from 'supertest';
import app from '../app';
describe('Auth Integration', () => {
  it('should login successfully with correct credentials', async () => {
    const res = await request(app).post('/api/auth/login').send({ username: 'validUser', password: 'validPassword' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('token');
  });
});