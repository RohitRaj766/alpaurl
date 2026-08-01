import { AppError, HttpStatus } from '@alpaurl/shared-utils';

export class InvalidTokenError extends AppError {
  constructor(message = 'Invalid authentication token') {
    super(message, HttpStatus.UNAUTHORIZED);
  }
}
