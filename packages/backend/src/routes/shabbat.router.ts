import { Router } from 'express';
import { shabbatController } from "../controllers/shabbat.controller";
import { authMiddleware } from '../middlewares/authMiddleware'; 

const router = Router();

router.get('/', authMiddleware, shabbatController.getAllShabbat);
export default router;

