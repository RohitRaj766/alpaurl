import { IHealthRepository } from '../interfaces/gateway.interface';

export class HealthRepository implements IHealthRepository {
  public async getSystemStatus(): Promise<{ gatewayOnline: boolean }> {
    return Promise.resolve({ gatewayOnline: true });
  }
}
