import { Pool } from 'pg';
import { MongoClient } from 'mongodb';

const createPostgresPool = (config: any): Pool => {
  return new Pool({
    user: config.user,
    host: config.host,
    database: config.database,
    password: config.password,
    port: config.port,
    ssl: { rejectUnauthorized: false }
  });
};

const createMongoClient = async (uri: string): Promise<MongoClient> => {
  try {
    const client = new MongoClient(uri, { useNewUrlParser: true, useUnifiedTopology: true });
    await client.connect();
    console.log('Connected to MongoDB');
    return client;
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    throw error;
  }
};

export { createPostgresPool, createMongoClient };