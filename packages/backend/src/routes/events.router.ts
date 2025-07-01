import { Router } from 'express';
import { eventsController } from '../controllers/events.controller';
import { authMiddleware } from '../middlewares/authMiddleware';
const router = Router();

router.get('/', eventsController.getAllEvents);
// router.get('/:id',authMiddleware, eventsController.getEventById);
// router.post('/',authMiddleware, eventsController.createEvent);

// עדכון אירוע (רק למשתמש מחובר)
router.put('/:id', authMiddleware, eventsController.updateEvent);

// מחיקת אירוע (רק למשתמש מחובר)
router.delete('/:id',  authMiddleware, eventsController.deleteEvent);

router.get('/:id', eventsController.getEventById);

// router.get("/dashboard", authMiddleware, (req, res) => {
//   res.json({ message: `Hello ${req.params?.email}` });
// });


router.post('/', eventsController.createEvent);
router.get('/getParticipantOfEvent/:id', eventsController.getParticipantOfEvent);
export default router;
