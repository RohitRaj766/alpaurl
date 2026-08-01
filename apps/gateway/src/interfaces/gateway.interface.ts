import { HealthCheckResponse } from '@alpaurl/shared-types';

export interface IHealthRepository {
  getSystemStatus(): Promise<{ gatewayOnline: boolean }>;
}

export interface IHealthService {
  checkHealth(): Promise<HealthCheckResponse>;
}
