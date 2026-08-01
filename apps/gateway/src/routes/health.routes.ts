import { Router } from 'express';
import { HealthController } from '../controllers/health.controller';
import { validateHealthQuery } from '../validators/health.validator';
import { asyncHandler } from '@alpaurl/shared-utils';

const router = Router();
const healthController = new HealthController();

router.get('/health', validateHealthQuery, asyncHandler(healthController.getHealth));

export default router;
