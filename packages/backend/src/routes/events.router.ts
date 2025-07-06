import { Router } from 'express';
import { eventsController } from '../controllers/events.controller';
import { authMiddleware } from '../middlewares/authMiddleware';
const router = Router();

router.get('/', eventsController.getAllEvents);
// router.get('/:id',authMiddleware, eventsController.getEventById);
// router.post('/',authMiddleware, eventsController.createEvent);

router.get('/:id', eventsController.getEventById);

// router.get("/dashboard", authMiddleware, (req, res) => {
//   res.json({ message: `Hello ${req.params?.email}` });
// });


router.post('/',eventsController.uploadImage, eventsController.createEvent);
router.get('/getParticipantOfEvent/:id', eventsController.getParticipantOfEvent);
export default router;
