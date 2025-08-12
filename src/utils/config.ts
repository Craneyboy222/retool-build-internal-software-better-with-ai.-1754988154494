/* Configuration */

import dotenv from 'dotenv';
dotenv.config();

interface Config {
  databaseUrl: string;
  port: number;
  jwtSecret: string;
}

export const config: Config = {
  databaseUrl: process.env.DATABASE_URL || 'mongodb://localhost:27017/myapp',
  port: parseInt(process.env.PORT || '3000', 10),
  jwtSecret: process.env.JWT_SECRET || 'your-secret-key'
};
