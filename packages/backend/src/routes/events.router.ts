import { Router } from 'express';
import { eventsController } from '../controllers/events.controller';
import { authMiddleware } from '../middlewares/authMiddleware';

const router: Router = Router();

router.get('/', eventsController.getAllEvents);
router.get('/user', eventsController.getAllUser );
router.get('/:id', eventsController.getEventById);

// router.get("/dashboard", authMiddleware, (req, res) => {
//   res.json({ message: `Hello ${req.params?.email}` });
// });

router.post('/', eventsController.createEvent);
router.get('/getParticipantOfEvent/:id', eventsController.getParticipantOfEvent);
router.put('/:id', eventsController.updateEvent);


router.get("/dashboard", authMiddleware, (req, res) => {
  res.json({ message: `Hello ${req.params?.email}` });
});
router.get('/:eventId/attendees', eventsController.getEventAttendees);
router.post('/JoiningTheEvent', eventsController.joinEvent);
export default router;
