import { Router } from 'express';
import { analyticsController } from '../controllers/analytics.controller';

const router = Router();
router.get('/weekly-active',analyticsController.getWeeklyActiveAccounts);

export default router;

