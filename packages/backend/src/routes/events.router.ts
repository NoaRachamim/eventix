import { Router } from 'express';
import { eventsController } from '../controllers/events.controller';
import { authMiddleware } from '../middlewares/authMiddleware';
const router = Router();

router.get('/', eventsController.getAllEvents);
router.get('/:id',authMiddleware, eventsController.getEventById);

router.get('/:eventId/attendees', eventsController.getEventAttendees);

// router.get("/dashboard", authMiddleware, (req, res) => {
//   res.json({ message: `Hello ${req.params?.email}` });
// });


router.post('/',eventsController.uploadImage, eventsController.createEvent);
// עדכון אירוע (רק למשתמש מחובר)
router.put('/:id', authMiddleware, eventsController.updateEvent);
// מחיקת אירוע (רק למשתמש מחובר)
router.delete('/:id', authMiddleware, eventsController.deleteEvent);
//יצירת אירוע חדש
router.post('/', authMiddleware,eventsController.createEvent);
//מקבל את כמות המשתתפים לאירוע והדרישות שלהם
router.get('/getParticipantOfEvent/:id', eventsController.getParticipantOfEvent);

router.put('/:id', eventsController.updateEvent);
router.get("/dashboard", authMiddleware, (req, res) => {
  res.json({ message: `Hello ${req.params?.email}` });
});
router.post('/JoiningTheEvent', eventsController.joinEvent);
export default router;
