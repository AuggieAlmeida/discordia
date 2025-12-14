import { config } from 'dotenv';

config();

export const env = {
  NODE_ENV: process.env['NODE_ENV'] || 'development',
  PORT: parseInt(process.env['PORT'] || '3002', 10),
  HOST: process.env['HOST'] || '0.0.0.0',
  CORS_ORIGIN: process.env['CORS_ORIGIN'] || '*',
  DOWNLOADS_DIR: process.env['DOWNLOADS_DIR'] || './downloads',
  REDIS_URL: process.env['REDIS_URL'] || 'redis://localhost:6379',
  RATE_LIMIT_MAX: parseInt(process.env['RATE_LIMIT_MAX'] || '100', 10),
  RATE_LIMIT_WINDOW: parseInt(process.env['RATE_LIMIT_WINDOW'] || '900000', 10), // 15 minutes
  CACHE_TTL: parseInt(process.env['CACHE_TTL'] || '3600', 10), // 1 hour
  JWT_SECRET: process.env['JWT_SECRET'] || 'fallback-secret-change-in-production',
  BACKEND_URL: process.env['BACKEND_URL'] || 'http://localhost:3001',
};
