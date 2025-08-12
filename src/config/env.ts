/* Environment variables */
import dotenv from 'dotenv';
dotenv.config();

export const ENVIRONMENT = process.env.NODE_ENV || 'development';
export const PORT = process.env.PORT || 3000;
export const DATABASE_URL = process.env.DATABASE_URL || 'postgres://user:password@localhost:5432/enterprise_db';
export const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/enterprise_db';
export const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey';
export const OPENAI_API_KEY = process.env.OPENAI_API_KEY || 'your-openai-api-key';