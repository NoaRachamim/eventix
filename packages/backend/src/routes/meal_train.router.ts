import express from 'express';
import {  MealTrainController } from '../controllers/meal_train.controller';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = express.Router();

router.get('/',authMiddleware, MealTrainController.getMealTrains);
router.post('/', MealTrainController.createMealTrainController);
router.get('/my/:mealTrainId', authMiddleware, MealTrainController.getMyMealTrainById);
router.get('/:mealTrainId', authMiddleware, MealTrainController.getMealTrainById);
router.post('/send-emails/:mealTrainId', MealTrainController.sendMailToVolunteers);



export default router;