import express from 'express';
import { completeOnboarding } from '../controllers/onboarding.controller';
const router = express.Router();
//router.post('/complete', completeOnboarding);
router.post('/complete', completeOnboarding);
export default router;