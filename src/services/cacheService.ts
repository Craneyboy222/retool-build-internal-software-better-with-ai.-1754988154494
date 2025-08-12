
import Redis from 'ioredis';
import { logError } from '../utils/logger';

const redis = new Redis();

export class CacheService {
  public async setCache(key: string, value: string, ttl: number): Promise<void> {
    try {
      await redis.set(key, value, 'EX', ttl);
    } catch (error) {
      logError('CacheService.setCache', error);
    }
  }

  public async getCache(key: string): Promise<string | null> {
    try {
      return await redis.get(key);
    } catch (error) {
      logError('CacheService.getCache', error);
      return null;
    }
  }
}