import Redis from 'ioredis';

const redis = new Redis();

export const cacheGet = async (key: string) => {
  return await redis.get(key);
};

export const cacheSet = async (key: string, value: string, ttl: number) => {
  await redis.set(key, value, 'EX', ttl);
};

export const cacheMiddleware = (req, res, next) => {
  const key = req.originalUrl;
  cacheGet(key).then(cachedResponse => {
    if (cachedResponse) {
      res.send(JSON.parse(cachedResponse));
    } else {
      res.sendResponse = res.send;
      res.send = (body) => {
        cacheSet(key, JSON.stringify(body), 60);
        res.sendResponse(body);
      };
      next();
    }
  });
};
