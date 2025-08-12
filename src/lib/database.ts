import { Pool } from 'pg';
import { MongoClient } from 'mongodb';

export const connectPostgres = (config: any): Pool => {
  return new Pool(config);
};

export const connectMongo = async (uri: string, options: any): Promise<MongoClient> => {
  const client = new MongoClient(uri, options);
  await client.connect();
  return client;
};