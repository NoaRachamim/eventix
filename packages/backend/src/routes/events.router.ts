import { Router } from 'express';
import { eventsController } from '../controllers/events.controller';
import { authenticateUser } from './middleware'; // ייבוא ה-middleware

const router = Router();

router.get('/', eventsController.getAllEvents);
router.get('/:id', eventsController.getEventById);

// כאן מוסיפים את authenticateUser לפני הפונקציה של העדכון
router.put('/:id', authenticateUser, eventsController.updateEvent);
router.delete('/:id', authenticateUser, eventsController.deleteEvent);

export default router;