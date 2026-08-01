import { prisma } from '../prisma/client';
import { IHealthRepository } from '../interfaces/analytics.interface';

export class HealthRepository implements IHealthRepository {
  public async getSystemStatus(): Promise<{ databaseConnected: boolean }> {
    try {
      await prisma.$queryRaw`SELECT 1`;
      return { databaseConnected: true };
    } catch {
      return { databaseConnected: false };
    }
  }
}
