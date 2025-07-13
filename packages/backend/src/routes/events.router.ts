import { Router } from 'express';
import { eventsController } from '../controllers/events.controller';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();
//  router.get('/user-events',authMiddleware, eventsController.getUserEventsWithFilter)
router.get('/user-events' ,eventsController.getUserEventsWithFilter)
router.get('/', eventsController.getAllEvents);
router.get('/:id', eventsController.getEventById);

router.get('/:eventId/attendees', eventsController.getEventAttendees);

// router.get("/dashboard", authMiddleware, (req, res) => {
//   res.json({ message: `Hello ${req.params?.email}` });
// });
// עדכון אירוע (רק למשתמש מחובר)
router.put('/:id', authMiddleware, eventsController.updateEvent);
// מחיקת אירוע (רק למשתמש מחובר)
router.delete('/:id', authMiddleware, eventsController.deleteEvent);
router.post('/', eventsController.createEvent);
router.get('/getParticipantOfEvent/:id', eventsController.getParticipantOfEvent);
router.put('/:id', eventsController.updateEvent);
router.get("/dashboard", authMiddleware, (req, res) => {
  res.json({ message: `Hello ${req.params?.email}` });
});
router.post('/JoiningTheEvent', eventsController.joinEvent);
export default router;
