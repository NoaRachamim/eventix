import { Router } from 'express';
import { eventsController } from '../controllers/events.controller';

const router = Router();

router.get('/', eventsController.getAllEvents);
router.get('/user', eventsController.getAllUser );
router.get('/:id', eventsController.getEventById);


export default router;
