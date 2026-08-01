import { Worker, Job } from 'bullmq';
import { createLogger } from '@alpaurl/shared-utils';
import { config } from '../configs/app.config';
import { AnalyticsJobData } from '../types/worker.types';

const logger = createLogger('analytics-worker-service');

export class WorkerService {
  private worker: Worker | null = null;

  public initialize(): void {
    logger.info('Initializing BullMQ Analytics Worker listener...');

    try {
      this.worker = new Worker<AnalyticsJobData>(
        'analytics-events',
        async (job: Job<AnalyticsJobData>) => {
          logger.info({ jobId: job.id, data: job.data }, 'Processing analytics job');
          // Job execution logic skeleton
          return { processed: true, timestamp: new Date().toISOString() };
        },
        {
          connection: {
            url: config.redisUrl,
          },
        },
      );

      this.worker.on('completed', (job) => {
        logger.info({ jobId: job.id }, 'Job completed successfully');
      });

      this.worker.on('failed', (job, err) => {
        logger.error({ jobId: job?.id, err }, 'Job processing failed');
      });
    } catch (error) {
      logger.error({ error }, 'Failed to connect BullMQ Worker to Redis');
    }
  }

  public async close(): Promise<void> {
    if (this.worker) {
      await this.worker.close();
    }
  }
}
