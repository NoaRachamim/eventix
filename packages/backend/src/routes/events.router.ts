import { Router } from 'express';
import { eventsController } from '../controllers/events.controller';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();
// router.get('/user-events',authMiddleware, eventsController.getUserEventsWithFilter)
router.get('/user-events' ,eventsController.getUserEventsWithFilter)
// router.get('/', eventsController.getAllEvents);
// router.get('/:id', eventsController.getEventById);


export default router;
