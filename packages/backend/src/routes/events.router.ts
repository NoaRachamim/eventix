import { Router } from 'express';
import { authMiddleware } from "../middlewares/authMiddleware";
import { eventsController } from '../controllers/events.controller';

const router = Router();

router.get('/', eventsController.getAllEvents);
router.get('/:id', eventsController.getEventById);
router.get("/dashboard", authMiddleware, (req, res) => {
  res.json({ message: `Hello ${req.params?.email}` });
});
router.get('/:eventId/attendees', eventsController.getEventAttendees);
router.post('/JoiningTheEvent', eventsController.joinEvent);
export default router;
