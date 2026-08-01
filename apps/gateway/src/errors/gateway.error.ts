import { AppError, HttpStatus } from '@alpaurl/shared-utils';

export class ProxyTargetError extends AppError {
  constructor(message = 'Target service unavailable') {
    super(message, HttpStatus.BAD_GATEWAY);
  }
}
