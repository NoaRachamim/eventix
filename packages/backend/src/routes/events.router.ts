import { Router } from 'express';
import { eventsController } from '../controllers/events.controller';

const router = Router();

router.get('/', eventsController.getAllEvents);
router.get('/:id', eventsController.getEventById);
router.post('/', eventsController.createEvent);
router.get('/getParticipantOfEvent/:id', eventsController.getParticipantOfEvent);
export default router;
