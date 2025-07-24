import { Router } from 'express';
import { userActivityController } from '../controllers/user_activity.controller';
import { authMiddleware } from '../middlewares/authMiddleware';

const router: Router = Router();

router.post('/add', authMiddleware, userActivityController.addUserActivity);
router.get('/monthly-active-users-by-app', userActivityController.getMonthlyActiveUsersByApp)
  
router.get('/cross-platform-adoption', userActivityController.getCrossPlatformAdoptionRate);
router.post('/add', authMiddleware, userActivityController.addUserActivity);
router.get('/monthly-active-users-by-app', userActivityController.getMonthlyActiveUsersByApp);
router.get('/overall-monthly-active-users', authMiddleware, userActivityController.getOverallMonthlyActiveUsers);

router.get('/analytics/user-acquisition', userActivityController.getUserAcquisitionAnalytics);

export default router;

 