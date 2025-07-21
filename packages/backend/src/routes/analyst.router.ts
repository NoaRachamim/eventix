import { Router } from 'express';
import { averageActualAttendeesController } from "../controllers/events.controller";
const router: Router = Router();

router.get("/analytics/average-attendees-actual", averageActualAttendeesController);

export default router;