
import { connectToDatabase } from '../src/database';

beforeAll(async () => {
  await connectToDatabase();
});

afterAll(async () => {
  // Close database connections and clean up resources
});
