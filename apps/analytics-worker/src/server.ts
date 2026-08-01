import { createApp } from './app';
import { config } from './configs/app.config';
import { WorkerService } from './services/worker.service';
import { createLogger } from '@alpaurl/shared-utils';

const logger = createLogger('analytics-worker-server');
const app = createApp();

const workerService = new WorkerService();
workerService.initialize();

app.listen(config.port, () => {
  logger.info(`Analytics Worker Health Server running on port ${config.port} [${config.env}]`);
});
