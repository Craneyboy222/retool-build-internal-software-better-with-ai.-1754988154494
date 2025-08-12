import NodeCache from 'node-cache';
import winston from 'winston';

const cache = new NodeCache();

export const setCache = (key: string, value: any, ttl: number) => {
    try {
        cache.set(key, value, ttl);
    } catch (error) {
        winston.error(`Cache set error: ${error.message}`);
    }
};

export const getCache = (key: string) => {
    try {
        return cache.get(key);
    } catch (error) {
        winston.error(`Cache get error: ${error.message}`);
        return null;
    }
};

export const delCache = (key: string) => {
    try {
        cache.del(key);
    } catch (error) {
        winston.error(`Cache delete error: ${error.message}`);
    }
};