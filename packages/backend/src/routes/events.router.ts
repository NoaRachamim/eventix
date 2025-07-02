import { Router } from 'express';
import { eventsController } from '../controllers/events.controller';
import { authMiddleware } from '../middlewares/authMiddleware';
const router = Router();

router.get('/', eventsController.getAllEvents);
// router.get('/:id',authMiddleware, eventsController.getEventById);
// router.post('/',authMiddleware, eventsController.createEvent);

router.get('/:id', eventsController.getEventById);
router.post('/JoiningTheEvent', eventsController.joinEvent);

// router.get("/dashboard", authMiddleware, (req, res) => {
//   res.json({ message: `Hello ${req.params?.email}` });
// });

router.post('/', eventsController.createEvent);
router.get('/getParticipantOfEvent/:id', eventsController.getParticipantOfEvent);

router.get("/dashboard", authMiddleware, (req, res) => {
  res.json({ message: `Hello ${req.params?.email}` });
});
router.get('/:eventId/attendees', eventsController.getEventAttendees);
router.post('/JoiningTheEvent', eventsController.joinEvent);
export default router;
