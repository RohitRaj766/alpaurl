import express, { Application } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import pinoHttp from 'pino-http';
import { createLogger } from '@alpaurl/shared-utils';
import routes from './routes';
import { errorHandler } from './middlewares/error.middleware';

const logger = createLogger('analytics-worker');

export const createApp = (): Application => {
  const app: Application = express();

  app.use(helmet());
  app.use(cors());
  app.use(express.json());
  app.use(pinoHttp({ logger }));

  app.use('/', routes);
  app.use(errorHandler);

  return app;
};
