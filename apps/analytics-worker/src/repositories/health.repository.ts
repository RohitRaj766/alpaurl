import Redis from 'ioredis';
import { config } from '../configs/app.config';
import { IHealthRepository } from '../interfaces/worker.interface';

export class HealthRepository implements IHealthRepository {
  public async getSystemStatus(): Promise<{ redisConnected: boolean }> {
    try {
      const redis = new Redis(config.redisUrl, { maxRetriesPerRequest: 1, connectTimeout: 1000 });
      const ping = await redis.ping();
      redis.disconnect();
      return { redisConnected: ping === 'PONG' };
    } catch {
      return { redisConnected: false };
    }
  }
}
