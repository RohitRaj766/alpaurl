import pino from 'pino';

export const createLogger = (serviceName: string) => {
  const isDevelopment = process.env.NODE_ENV !== 'production';

  return pino({
    name: serviceName,
    level: process.env.LOG_LEVEL || 'info',
    transport: isDevelopment
      ? {
          target: 'pino-pretty',
          options: {
            colorize: true,
            translateTime: 'SYS:yyyy-mm-dd HH:MM:ss',
            ignore: 'pid,hostname',
          },
        }
      : undefined,
  });
};

export const logger = createLogger('alpaurl-service');
