import { HealthCheckResponse } from '@alpaurl/shared-types';

export interface IHealthRepository {
  getSystemStatus(): Promise<{ redisConnected: boolean }>;
}

export interface IHealthService {
  checkHealth(): Promise<HealthCheckResponse>;
}
