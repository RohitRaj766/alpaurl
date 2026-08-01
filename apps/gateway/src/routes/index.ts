import { Router } from 'express';
import healthRoutes from './health.routes';
import { authServiceProxy, urlServiceProxy, analyticsServiceProxy } from '../middlewares/proxy.middleware';

const router = Router();

router.use('/', healthRoutes);
router.use('/api/auth', authServiceProxy);
router.use('/api/url', urlServiceProxy);
router.use('/api/analytics', analyticsServiceProxy);

export default router;
