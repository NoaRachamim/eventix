// import { Router } from 'express';
// import { eventsController } from '../controllers/events.controller';
// import fs from 'fs';
// import path from 'path';
// import { createClient } from '@supabase/supabase-js';
// import dotenv from 'dotenv';

// dotenv.config();
// import { authMiddleware } from '../middlewares/authMiddleware';

// const router: Router = Router();


// const supabase = createClient(
//   process.env.SUPABASE_URL!,
//   process.env.SUPABASE_ANON_KEY!
// );


// router.get('/', eventsController.getAllEvents);
// router.get('/preview/:id', eventsController.previewEventHtml);
// // router.get('/:id', eventsController.getEventById);
// router.get('/:id',authMiddleware, eventsController.getEventById);
// router.get('/:eventId/attendees', eventsController.getEventAttendees);

// // router.get("/dashboard", authMiddleware, (req, res) => {
// //   res.json({ message: `Hello ${req.params?.email}` });
// // });

// //יצירת אירוע חדש
// router.post(
//   '/',
//   authMiddleware, // אם נדרש שהמשתמש יהיה מחובר
//   eventsController.uploadImage, // כדי להעלות את התמונה
//   eventsController.createEvent // כדי לשמור את האירוע במסד
// );
// // עדכון אירוע (רק למשתמש מחובר)
// router.put('/:id',authMiddleware, eventsController.updateEvent);
// // מחיקת אירוע (רק למשתמש מחובר)
// router.delete('/:id', authMiddleware, eventsController.deleteEvent);


// //מקבל את כמות המשתתפים לאירוע והדרישות שלהם
// router.get('/getParticipantOfEvent/:id', eventsController.getParticipantOfEvent);

// router.put('/:id', eventsController.updateEvent);
// router.get("/dashboard", authMiddleware, (req, res) => {
//   res.json({ message: `Hello ${req.params?.email}` });
// });
// router.post('/JoiningTheEvent', eventsController.joinEvent);
// export default router;
import { Router } from 'express';
import { eventsController } from '../controllers/events.controller';
import fs from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();
import { authMiddleware } from '../middlewares/authMiddleware';

// const router = Router();
const router: Router = Router();

const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_ANON_KEY!
);

router.get('/', eventsController.getAllEvents);

router.get('/preview/:id', eventsController.previewEventHtml);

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
router.post('/JoiningTheEvent', authMiddleware , eventsController.joinEvent);
export default router;
