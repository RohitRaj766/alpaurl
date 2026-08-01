import { validateRequest } from '@alpaurl/shared-validation';
import { healthCheckQuerySchema } from '../schemas/health.schema';

export const validateHealthQuery = validateRequest({
  query: healthCheckQuerySchema,
});
