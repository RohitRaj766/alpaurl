import { validateEnv } from '@alpaurl/shared-config';

const env = validateEnv(process.env);

export const config = {
  env: env.NODE_ENV,
  port: process.env.PORT ? parseInt(process.env.PORT, 10) : 3004,
  serviceName: 'analytics-worker',
  logLevel: env.LOG_LEVEL,
  redisUrl: env.REDIS_URL || 'redis://localhost:6379',
};
