
import { connectToDatabase } from '../src/database';

export const userFixture = async () => {
  const connection = await connectToDatabase();
  // Create and return a new user for testing
};

export const toolFixture = async () => {
  const connection = await connectToDatabase();
  // Create and return a new tool for testing
};
