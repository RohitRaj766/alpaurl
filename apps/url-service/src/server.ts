import { createApp } from './app';
import { config } from './configs/app.config';
import { createLogger } from '@alpaurl/shared-utils';

const logger = createLogger('url-service-server');
const app = createApp();

app.listen(config.port, () => {
  logger.info(`URL Service running on port ${config.port} [${config.env}]`);
  logger.info(`Swagger UI available at http://localhost:${config.port}/api-docs`);
});
