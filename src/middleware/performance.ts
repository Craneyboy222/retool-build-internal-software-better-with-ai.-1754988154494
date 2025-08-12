import express from 'express';
import { performance } from 'perf_hooks';

const app = express();

app.use((req, res, next) => {
  const start = performance.now();
  res.on('finish', () => {
    const duration = performance.now() - start;
    console.log(`Request to ${req.path} took ${duration}ms`);
  });
  next();
});

export default app;
