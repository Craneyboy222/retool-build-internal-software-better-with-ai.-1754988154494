
import { connectToDatabase, getUserById, createUser, updateUser, deleteUser } from '../src/database';
import { expect } from '@jest/globals';

describe('Database Service Unit Tests', () => {
  beforeAll(async () => {
    await connectToDatabase();
  });

  test('should create a new user', async () => {
    const user = await createUser({ name: 'Test User', email: 'test@example.com' });
    expect(user).toHaveProperty('id');
    expect(user.name).toBe('Test User');
  });

  test('should retrieve a user by ID', async () => {
    const user = await getUserById(1);
    expect(user).toHaveProperty('id', 1);
  });

  test('should update user information', async () => {
    const updatedUser = await updateUser(1, { name: 'Updated User' });
    expect(updatedUser.name).toBe('Updated User');
  });

  test('should delete a user', async () => {
    const result = await deleteUser(1);
    expect(result).toBe(true);
  });
});
