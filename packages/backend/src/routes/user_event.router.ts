import { Router } from 'express';
import { UserEventsController } from '../controllers/user_events.controller';

const router = Router();

router.get('/', UserEventsController.getAllUserEvents);
router.get('/:id', UserEventsController.getUserEventByUserId);
router.post('/', UserEventsController.createUserEvent);
router.delete('/remove-user', UserEventsController.removeUserFromEvent);

export default router;