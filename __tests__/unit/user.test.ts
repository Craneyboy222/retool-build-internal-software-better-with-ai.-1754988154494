import { getUser, createUser } from '../services/user';
describe('User Service', () => {
  it('should retrieve a user by ID', async () => {
    const user = await getUser(1);
    expect(user.id).toBe(1);
  });
  it('should create a new user', async () => {
    const newUser = await createUser({ name: 'John Doe', email: 'john@example.com' });
    expect(newUser).toHaveProperty('id');
  });
});