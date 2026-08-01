import { validateEnv } from '@alpaurl/shared-config';

const env = validateEnv(process.env);

export const config = {
  env: env.NODE_ENV,
  port: process.env.PORT ? parseInt(process.env.PORT, 10) : 3002,
  serviceName: 'url-service',
  logLevel: env.LOG_LEVEL,
  databaseUrl: env.DATABASE_URL || 'postgresql://postgres:postgres@localhost:5432/alpaurl_url?schema=public',
};
