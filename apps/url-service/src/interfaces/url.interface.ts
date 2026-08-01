import { HealthCheckResponse } from '@alpaurl/shared-types';

export interface IHealthRepository {
  getSystemStatus(): Promise<{ databaseConnected: boolean }>;
}

export interface IHealthService {
  checkHealth(): Promise<HealthCheckResponse>;
}
