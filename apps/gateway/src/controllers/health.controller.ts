import { Request, Response } from 'express';
import { HealthService } from '../services/health.service';
import { HttpStatus } from '@alpaurl/shared-utils';

export class HealthController {
  private healthService: HealthService;

  constructor() {
    this.healthService = new HealthService();
  }

  public getHealth = async (_req: Request, res: Response): Promise<void> => {
    const health = await this.healthService.checkHealth();
    const statusCode = health.status === 'UP' ? HttpStatus.OK : HttpStatus.SERVICE_UNAVAILABLE;
    res.status(statusCode).json(health);
  };
}
