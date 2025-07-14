//meal_train.router.ts---------------
import { Router } from 'express';
import { MealTrainController } from '../controllers/meal_train.controller';

const router = Router();

// עבור טבלת meal_trains
router.get('/meal-trains', MealTrainController.getAllMealTrains);
router.post('/meal-trains', MealTrainController.createMealTrain);
router.put('/meal-trains/:id', MealTrainController.updateMealTrain); // עדכון פרטי MealTrain
router.post('/meal-trains/:id/share', MealTrainController.shareMealTrain); // שתף MealTrain
router.post('/meal-trains/:id/send-update', MealTrainController.sendUpdate); // שלח עדכון

// עבור טבלת meal_train_dates
router.get('/meal-train-dates', MealTrainController.getAllMealTrainDates);
router.post('/meal-train-dates', MealTrainController.createMealTrainDate);

export default router;
