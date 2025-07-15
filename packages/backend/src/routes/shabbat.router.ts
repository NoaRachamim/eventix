
// backend/src/routes/shabbat.router.ts
import { Router } from 'express';
import { shabbatController } from "../controllers/shabbat.controller";
import { authMiddleware } from '../middlewares/authMiddleware'; // חשוב שהשורה הזו תהיה אם תשתמשי בו

const router = Router();


// router.get('/', shabbatController.getAllShabbat); 
//עבור בדיקה בפוסטמן ללק קבלת טוקן- להחליף בשורת ההערה
router.get('/', authMiddleware, shabbatController.getAllShabbat);
// router.get('/decision', authMiddleware, shabbatController.getShabbatDecision);
router.get('/decision', shabbatController.getShabbatDecision);


export default router;

