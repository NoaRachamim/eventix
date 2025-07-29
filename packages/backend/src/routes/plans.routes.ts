import express from 'express';
import { getPlansThisWeek } from '../controllers/plans.controller';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = express.Router();

router.get('/plans-this-week', getPlansThisWeek.getPlansThisWeek);

export default router;
