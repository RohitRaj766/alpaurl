import { HealthCheckResponse } from '@alpaurl/shared-types';
import { HealthRepository } from '../repositories/health.repository';
import { config } from '../configs/app.config';
import { formatBytes } from '../utils/analytics.utils';

export class HealthService {
  private healthRepository: HealthRepository;

  constructor() {
    this.healthRepository = new HealthRepository();
  }

  public async checkHealth(): Promise<HealthCheckResponse> {
    const memory = process.memoryUsage();
    const statusResult = await this.healthRepository.getSystemStatus();

    return {
      status: statusResult.databaseConnected ? 'UP' : 'DOWN',
      service: config.serviceName,
      uptime: process.uptime(),
      timestamp: new Date().toISOString(),
      environment: config.env,
      memoryUsage: {
        rss: formatBytes(memory.rss),
        heapTotal: formatBytes(memory.heapTotal),
        heapUsed: formatBytes(memory.heapUsed),
      },
    };
  }
}
