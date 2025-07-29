import express from 'express';
import {  MealTrainController } from '../controllers/meal_train.controller';
import { authMiddleware } from '../middlewares/authMiddleware';
import multer from 'multer';
const router = express.Router();
const upload=multer({dest:'uploads/'})
router.post('/',authMiddleware,
      upload.single('Image'),
       MealTrainController.createMealTrainController);
router.get('/with-volunteers', authMiddleware, MealTrainController.getWithVolunteers);//////////////////
router.get('/',authMiddleware, MealTrainController.getMealTrains);



// router.post('/send-admin-reminder',MealTrainController.sendAdminReminder);
// router.post('/send-participant-reminder', MealTrainController.sendParticipantReminder);
router.get('/:mealTrainId/dates', MealTrainController.getMealTrainDates);
router.post('/', MealTrainController.createMealTrainController);
router.get('/my/:mealTrainId', authMiddleware, MealTrainController.getMyMealTrainById);
router.get('/:mealTrainId', authMiddleware, MealTrainController.getMealTrainById);
router.post('/send-emails/:mealTrainId', MealTrainController.sendMailToVolunteers);



export default router;