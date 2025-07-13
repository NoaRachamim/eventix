import { Router } from 'express';
import { eventsController } from '../controllers/events.controller';
import { authMiddleware } from '../middlewares/authMiddleware';
<<<<<<< HEAD
const router = Router();

router.get('/', eventsController.getAllEvents);
// router.get('/:id',authMiddleware, eventsController.getEventById);
// router.post('/',authMiddleware, eventsController.createEvent);

router.get('/:id', eventsController.getEventById);
=======

const router: Router = Router();

router.get('/', eventsController.getAllEvents);
router.get('/:id',authMiddleware, eventsController.getEventById);
>>>>>>> main

router.get('/:eventId/attendees', eventsController.getEventAttendees);

// router.get("/dashboard", authMiddleware, (req, res) => {
//   res.json({ message: `Hello ${req.params?.email}` });
// });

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


//מקבל את כמות המשתתפים לאירוע והדרישות שלהם
router.get('/getParticipantOfEvent/:id', eventsController.getParticipantOfEvent);

router.put('/:id', eventsController.updateEvent);
router.get("/dashboard", authMiddleware, (req, res) => {
  res.json({ message: `Hello ${req.params?.email}` });
});
router.post('/JoiningTheEvent', eventsController.joinEvent);
export default router;
