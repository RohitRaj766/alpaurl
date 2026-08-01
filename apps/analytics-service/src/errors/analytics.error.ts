import { AppError, HttpStatus } from '@alpaurl/shared-utils';

export class AnalyticsProcessingError extends AppError {
  constructor(message = 'Failed to process analytics event') {
    super(message, HttpStatus.INTERNAL_SERVER_ERROR);
  }
}
