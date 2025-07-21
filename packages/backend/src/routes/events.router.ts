import { Router } from 'express';
import { eventsController } from '../controllers/events.controller';
import fs from 'fs';
import path from 'path';
import { createClient } from '@supabase/supabase-js';
import dotenv from 'dotenv';

dotenv.config();
import { authMiddleware } from '../middlewares/authMiddleware';
<<<<<<< HEAD
import multer from 'multer'
=======

// const router = Router();
>>>>>>> 144de8eb1734916ea1709c891b66e45177e26053
const router: Router = Router();
const upload=multer({dest:'uploads/'})

<<<<<<< HEAD

=======
>>>>>>> 144de8eb1734916ea1709c891b66e45177e26053
const supabase = createClient(
  process.env.SUPABASE_URL!,
  process.env.SUPABASE_ANON_KEY!
);

<<<<<<< HEAD

=======
>>>>>>> 144de8eb1734916ea1709c891b66e45177e26053
router.get('/', eventsController.getAllEvents);

router.get('/preview/:id', eventsController.previewEventHtml);

//מי שעשתה את הניתוב הזה- עשית נוסף בלי אימות משתמש בשביל בדיקה בפוסטמן?
// router.get('/:id', eventsController.getEventById);
router.get('/:id',authMiddleware, eventsController.getEventById);

router.get('/:eventId/attendees', eventsController.getEventAttendees);

// router.get("/dashboard", authMiddleware, (req, res) => {
//   res.json({ message: `Hello ${req.params?.email}` });
// });

//יצירת אירוע חדש
router.post(
  '/',
  authMiddleware,                // בודק שהמשתמש מחובר (ומצרף את ה־user ל־req)
  upload.single('thumbnail'),    // מקבל קובץ תמונה בשם 'thumbnail' ושם אותו ב־req.file
  eventsController.createEvent   // הפונקציה שכתבת שמטפלת בלוגיקה של ההעלאה והשמירה
);
// עדכון אירוע (רק למשתמש מחובר)
router.put('/:id', authMiddleware, eventsController.updateEvent);
// מחיקת אירוע (רק למשתמש מחובר)
router.delete('/:id', authMiddleware, eventsController.deleteEvent);
// router.get('/user-events', authMiddleware, eventsController.getUserEventsWithFilter)

//מקבל את כמות המשתתפים לאירוע והדרישות שלהם
router.get('/getParticipantOfEvent/:id', eventsController.getParticipantOfEvent);
router.put('/:id', eventsController.updateEvent);
router.get("/dashboard", authMiddleware, (req, res) => {
  res.json({ message: `Hello ${req.params?.email}` });
});
router.post('/JoiningTheEvent', authMiddleware , eventsController.joinEvent);
export default router;
