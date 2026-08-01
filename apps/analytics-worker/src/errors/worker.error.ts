import { AppError, HttpStatus } from '@alpaurl/shared-utils';

export class WorkerJobError extends AppError {
  constructor(message = 'Analytics worker failed to process queue job') {
    super(message, HttpStatus.INTERNAL_SERVER_ERROR);
  }
}
