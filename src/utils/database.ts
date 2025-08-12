import { Pool, PoolConfig } from 'pg';
import { MongoClient, Db } from 'mongodb';
import winston from 'winston';

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [
    new winston.transports.Console(),
    new winston.transports.File({ filename: 'error.log', level: 'error' }),
    new winston.transports.File({ filename: 'combined.log' })
  ]
});

export class Database {
  private pgPool: Pool;
  private mongoClient: MongoClient;
  private mongoDb: Db;

  constructor(pgConfig: PoolConfig, mongoUri: string) {
    this.pgPool = new Pool(pgConfig);
    this.mongoClient = new MongoClient(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true });
  }

  async connectMongo(dbName: string): Promise<void> {
    try {
      await this.mongoClient.connect();
      this.mongoDb = this.mongoClient.db(dbName);
      logger.info('Connected to MongoDB');
    } catch (error) {
      logger.error('MongoDB connection error', error);
      throw error;
    }
  }

  async queryPg(queryText: string, params?: any[]): Promise<any> {
    try {
      const res = await this.pgPool.query(queryText, params);
      return res.rows;
    } catch (error) {
      logger.error('PostgreSQL query error', error);
      throw error;
    }
  }

  getMongoCollection(collectionName: string) {
    if (!this.mongoDb) {
      throw new Error('MongoDB not connected');
    }
    return this.mongoDb.collection(collectionName);
  }

  async closeConnections(): Promise<void> {
    await this.pgPool.end();
    await this.mongoClient.close();
  }
}