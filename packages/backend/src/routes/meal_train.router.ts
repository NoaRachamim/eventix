import express from 'express';
import {  MealTrainController } from '../controllers/meal_train.controller';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = express.Router();

router.get('/',authMiddleware, MealTrainController.getMealTrains);
router.get('/:id', MealTrainController.getMealTrainById);
router.get('/:mealTrainId/dates', MealTrainController.getMealTrainDates);
router.put('/:id/dates', MealTrainController.addMealTrainDateController);
router.get('/my/:mealTrainId', authMiddleware, MealTrainController.getMyMealTrainById);
router.get('/:mealTrainId', authMiddleware, MealTrainController.getMealTrainById);

export default router;