import { Router } from 'express';
import { userActinityController } from '../controllers/user_activity.controller';
import { authMiddleware } from '../middlewares/authMiddleware';

const router: Router = Router();

router.post('/add', authMiddleware, userActinityController.addUserActivity);
router.get('/monthly-active-users-by-app', userActinityController.getMonthlyActiveUsersByApp)
  
router.get('/cross-platform-adoption', userActinityController.getCrossPlatformAdoptionRate);

router.get('/analytics/user-acquisition', userActinityController.getUserAcquisitionAnalytics);

export default router;