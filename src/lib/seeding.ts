import { Seeding } from '../utils/seeding';
import { Pool } from 'pg';
import { Db } from 'mongodb';

export async function seedDatabase(pgPool: Pool, mongoDb: Db): Promise<void> {
  const seeding = new Seeding(pgPool, mongoDb);
  await seeding.seedPg('INSERT INTO users (username, email) VALUES ($1, $2)', ['testuser', 'test@example.com']);
  await seeding.seedMongo('users', [{ username: 'testuser', email: 'test@example.com' }]);
}