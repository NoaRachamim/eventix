//shabbat.router
import { Router } from 'express';
import { shabbatController } from "../controllers/shabbat.controller";
import { authMiddleware } from '../middlewares/authMiddleware'; 
import { analyticsController } from '../controllers/analytics.controller';
// import { analyticsController } from '../controllers/analytics.controller';

const router = Router();
router.get('/', authMiddleware, shabbatController.getAllShabbat);

router.get('/location-shares',authMiddleware,shabbatController.getMyLocationShares);

router.delete('/location-shares/:accountBId', shabbatController.deleteMyLocationShare);
// router.get('/decision', authMiddleware, shabbatController.getShabbatDecision);
router.get('/decision', shabbatController.getShabbatDecision);
router.get('/analytics/weekly-active',analyticsController.getWeeklyActiveAccounts);

router.get('/decision', authMiddleware, shabbatController.getShabbatDecision);



router.post('/plan', authMiddleware, shabbatController.savePlan);



//לצורך בדיקות- להחליף בין השורות
// router.get('/', shabbatController.getAllShabbat);

export default router;

