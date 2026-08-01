import { createApp } from './app';
import { config } from './configs/app.config';
import { createLogger } from '@alpaurl/shared-utils';

const logger = createLogger('gateway-server');
const app = createApp();

app.listen(config.port, () => {
  logger.info(`API Gateway running on port ${config.port} [${config.env}]`);
  logger.info(`Gateway Swagger Docs available at http://localhost:${config.port}/api-docs`);
});
