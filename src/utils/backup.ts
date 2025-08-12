import { exec } from 'child_process';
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

export class Backup {
  static backupPostgreSQL(databaseName: string, filePath: string): Promise<void> {
    return new Promise((resolve, reject) => {
      exec(`pg_dump ${databaseName} > ${filePath}`, (error) => {
        if (error) {
          logger.error('PostgreSQL backup error', error);
          return reject(error);
        }
        logger.info('PostgreSQL backup completed successfully');
        resolve();
      });
    });
  }

  static backupMongoDB(uri: string, databaseName: string, filePath: string): Promise<void> {
    return new Promise((resolve, reject) => {
      exec(`mongodump --uri=