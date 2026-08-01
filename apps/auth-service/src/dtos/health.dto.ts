export interface HealthCheckDto {
  status: 'UP' | 'DOWN';
  service: string;
  uptime: number;
  timestamp: string;
  environment: string;
  memoryUsage: {
    rss: string;
    heapTotal: string;
    heapUsed: string;
  };
}
