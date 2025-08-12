import { Pool } from 'pg';
import { Db } from 'mongodb';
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

export class Seeding {
  private pgPool: Pool;
  private mongoDb: Db;

  constructor(pgPool: Pool, mongoDb: Db) {
    this.pgPool = pgPool;
    this.mongoDb = mongoDb;
  }

  async seedPg(queryText: string, params?: any[]): Promise<void> {
    try {
      await this.pgPool.query(queryText, params);
      logger.info('PostgreSQL seeding executed successfully');
    } catch (error) {
      logger.error('PostgreSQL seeding error', error);
      throw error;
    }
  }

  async seedMongo(collectionName: string, documents: any[]): Promise<void> {
    try {
      const collection = this.mongoDb.collection(collectionName);
      await collection.insertMany(documents);
      logger.info('MongoDB seeding executed successfully');
    } catch (error) {
      logger.error('MongoDB seeding error', error);
      throw error;
    }
  }
}