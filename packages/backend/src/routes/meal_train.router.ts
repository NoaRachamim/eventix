import express from 'express';
import {  MealTrainController } from '../controllers/meal_train.controller';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = express.Router();

router.get('/with-volunteers', authMiddleware, MealTrainController.getWithVolunteers);//////////////////
router.get('/',authMiddleware, MealTrainController.getMealTrains);
router.get('/:id', MealTrainController.getMealTrainByIdOne);
router.get('/:mealTrainId/dates', MealTrainController.getMealTrainDatesOne);
router.put('/:id', MealTrainController.addMealTrainDateControllerOne);
// router.post('/send-admin-reminder',MealTrainController.sendAdminReminder);
// router.post('/send-participant-reminder', MealTrainController.sendParticipantReminder);
router.get('/:mealTrainId/dates', MealTrainController.getMealTrainDates);
router.post('/', MealTrainController.createMealTrainController);
router.get('/my/:mealTrainId', authMiddleware, MealTrainController.getMyMealTrainById);
router.get('/:mealTrainId', authMiddleware, MealTrainController.getMealTrainById);
router.post('/send-emails/:mealTrainId', MealTrainController.sendMailToVolunteers);



export default router;