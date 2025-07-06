import { Router } from 'express';
import { eventsController } from '../controllers/events.controller';
import { authMiddleware } from "../middlewares/authMiddleware";

const router = Router();

router.get('/', eventsController.getAllEvents);
router.get('/user', eventsController.getAllUser );
router.get('/:id', eventsController.getEventById);
router.get("/dashboard", authMiddleware, (req, res) => {
  res.json({ message: `Hello ${req.params?.email}` });
});


export default router;
