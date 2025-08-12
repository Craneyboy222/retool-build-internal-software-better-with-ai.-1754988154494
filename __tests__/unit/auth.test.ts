import { authenticateUser } from '../services/auth';
describe('Authentication Service', () => {
  it('should authenticate user with valid credentials', async () => {
    const result = await authenticateUser('validUser', 'validPassword');
    expect(result).toBe(true);
  });
  it('should not authenticate user with invalid credentials', async () => {
    const result = await authenticateUser('invalidUser', 'invalidPassword');
    expect(result).toBe(false);
  });
});