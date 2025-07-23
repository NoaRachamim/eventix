// meal_train.router.ts
import { Router } from 'express';
import { MealTrainController } from '../controllers/meal_train.controller';
import { authMiddleware } from '../middlewares/authMiddleware';
import express from 'express';

const router = Router();
router.get('/',authMiddleware, MealTrainController.getMealTrains);
router.get('/my/:mealTrainId', authMiddleware, MealTrainController.getMyMealTrainById);
router.get('/:mealTrainId', authMiddleware, MealTrainController.getMealTrainById);

// עבור טבלת meal_trains
router.get('/meal-trains', MealTrainController.getAllMealTrains);
router.post('/meal-trains', MealTrainController.createMealTrain);
router.put('/meal-trains/:id', MealTrainController.updateMealTrain); // עדכון רכבת הארוחות
router.get('/meal-trains/check-admin/:meal_train_id', MealTrainController.checkIfAdmin);
router.get('/meal-trains/:id', MealTrainController.getMealTrainById); //   קבלת רכבת לפי מזהה
// עבור טבלת meal_train_dates
router.get('/meal-train-dates', MealTrainController.getAllMealTrainDates);
router.post('/meal-train-dates', MealTrainController.createMealTrainDate);
router.get('/meal-train-dates/volunteers/:meal_train_id', MealTrainController.getVolunteerCountByMealTrainId); // קבלת כמות מתנדבים
router.post('/meal-train-dates/send-update/:meal_train_id', MealTrainController.sendUpdateToVolunteers); // שליחת עדכון למתנדבים
router.post('/meal-train-dates/volunteer/:meal_train_date_id', MealTrainController.volunteerForDate); // נתיב להתנדבות לתאריך

export default router;
