import { Pool } from 'pg';
import { MongoClient } from 'mongodb';
import { validateData } from '../lib/validation';

class DatabaseService {
  private pgPool: Pool;
  private mongoClient: MongoClient;

  constructor(pgConfig: any, mongoConfig: any) {
    this.pgPool = new Pool(pgConfig);
    this.mongoClient = new MongoClient(mongoConfig.uri, mongoConfig.options);
  }

  async queryPostgres(query: string, params: any[]): Promise<any> {
    try {
      const client = await this.pgPool.connect();
      const res = await client.query(query, params);
      client.release();
      return res.rows;
    } catch (err) {
      console.error('Postgres query error', err);
      throw err;
    }
  }

  async queryMongo(collection: string, query: any): Promise<any> {
    try {
      await this.mongoClient.connect();
      const db = this.mongoClient.db();
      const result = await db.collection(collection).find(query).toArray();
      return result;
    } catch (err) {
      console.error('MongoDB query error', err);
      throw err;
    }
  }

  async validateAndInsert(collection: string, data: any): Promise<void> {
    const isValid = validateData(data);
    if (!isValid) {
      throw new Error('Data validation failed');
    }
    await this.queryMongo(collection, { $insert: data });
  }
}

export default DatabaseService;