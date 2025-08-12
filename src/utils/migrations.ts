import { Pool } from 'pg';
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

export class Migrations {
  private pgPool: Pool;

  constructor(pgPool: Pool) {
    this.pgPool = pgPool;
  }

  async runMigration(queryText: string): Promise<void> {
    try {
      await this.pgPool.query(queryText);
      logger.info('Migration executed successfully');
    } catch (error) {
      logger.error('Migration execution error', error);
      throw error;
    }
  }
}