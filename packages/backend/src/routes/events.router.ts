import { Router } from 'express';
import { eventsController } from '../controllers/events.controller';
// אם יש לך middleware לאימות משתמש:
import {  authMiddleware } from '../middlewares/authMiddleware';

const router = Router();

router.get('/', eventsController.getAllEvents);
router.get('/:id', eventsController.getEventById);

// עדכון אירוע (רק למשתמש מחובר)
router.put('/:id', authMiddleware, eventsController.updateEvent);

// מחיקת אירוע (רק למשתמש מחובר)
router.delete('/:id',  authMiddleware, eventsController.deleteEvent);

export default router;