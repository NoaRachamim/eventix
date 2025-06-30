import { Router } from 'express';
import { eventsController} from '../controllers/events.controller';

const router = Router();

router.get('/', eventsController.getAllEvents);
router.get('/:id', eventsController.getEventById);
router.get('/:eventId/attendees', eventsController.getEventAttendees);



export default router;
