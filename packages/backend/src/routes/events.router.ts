import { Router } from 'express';
import { eventsController } from '../controllers/events.controller';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();

router.get('/user-events', authMiddleware, eventsController.getUserEventsWithFilter);
//מקבל את כמות המשתתפים לאירוע והדרישות שלהם
router.get('/getParticipantOfEvent/:id', eventsController.getParticipantOfEvent);
router.get("/dashboard", authMiddleware, (req, res) => {
  res.json({ message: `Hello ${req.params?.email}` });
});
router.get('/:eventId/attendees', eventsController.getEventAttendees);
router.get('/:id',authMiddleware, eventsController.getEventById);
router.get('/', eventsController.getAllEvents);
//יצירת אירוע חדש
router.post(
  '/',
  authMiddleware, // אם נדרש שהמשתמש יהיה מחובר
  eventsController.uploadImage, // כדי להעלות את התמונה
  eventsController.createEvent // כדי לשמור את האירוע במסד
);
// עדכון אירוע (רק למשתמש מחובר)
router.put('/:id',authMiddleware, eventsController.updateEvent);
// מחיקת אירוע (רק למשתמש מחובר)
router.delete('/:id', authMiddleware, eventsController.deleteEvent);

router.post('/JoiningTheEvent', eventsController.joinEvent);
export default router;