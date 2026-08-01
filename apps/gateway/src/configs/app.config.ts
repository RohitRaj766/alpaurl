import { validateEnv } from '@alpaurl/shared-config';

const env = validateEnv(process.env);

export const config = {
  env: env.NODE_ENV,
  port: process.env.PORT ? parseInt(process.env.PORT, 10) : 8000,
  serviceName: 'gateway',
  logLevel: env.LOG_LEVEL,
  services: {
    auth: process.env.AUTH_SERVICE_URL || 'http://localhost:3001',
    url: process.env.URL_SERVICE_URL || 'http://localhost:3002',
    analytics: process.env.ANALYTICS_SERVICE_URL || 'http://localhost:3003',
  },
};
