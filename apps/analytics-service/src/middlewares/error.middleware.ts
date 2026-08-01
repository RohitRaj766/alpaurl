import { Request, Response, NextFunction } from 'express';
import { AppError, HttpStatus, createLogger } from '@alpaurl/shared-utils';

const logger = createLogger('analytics-service-error');

export const errorHandler = (
  err: Error | AppError,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  const isAppError = err instanceof AppError;
  const statusCode = isAppError ? err.statusCode : HttpStatus.INTERNAL_SERVER_ERROR;
  const message = err.message || 'Internal Server Error';
  const details = isAppError ? err.details : undefined;

  logger.error({ err, statusCode, details }, 'Handled exception in analytics-service');

  res.status(statusCode).json({
    success: false,
    error: {
      code: isAppError ? err.constructor.name : 'InternalServerError',
      message,
      ...(details ? { details } : {}),
    },
    timestamp: new Date().toISOString(),
  });
};
