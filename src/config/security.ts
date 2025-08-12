export const securityConfig = {
  jwtSecret: process.env.JWT_SECRET || 'defaultSecret',
  encryptionKey: process.env.ENCRYPTION_KEY || 'defaultEncryptionKey',
  allowedOrigins: process.env.ALLOWED_ORIGINS || '*',
  rateLimitMax: 100,
  rateLimitWindowMs: 15 * 60 * 1000
};