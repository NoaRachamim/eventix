import { Router } from 'express';
import { shabbatController } from "../controllers/shabbat.controller";
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();

router.get('/', authMiddleware, shabbatController.getAllShabbat);
// router.get('/decision', authMiddleware, shabbatController.getShabbatDecision);
router.get('/decision', shabbatController.getShabbatDecision);
router.get('/decision', authMiddleware, shabbatController.getShabbatDecision);
router.post('/plan', authMiddleware, shabbatController.savePlan);
//לצורך בדיקות- להחליף בין השורות
// router.get('/', shabbatController.getAllShabbat);

export default router;

