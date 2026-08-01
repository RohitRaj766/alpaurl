import { AppError, HttpStatus } from '@alpaurl/shared-utils';

export class UrlNotFoundError extends AppError {
  constructor(message = 'Requested URL was not found') {
    super(message, HttpStatus.NOT_FOUND);
  }
}
