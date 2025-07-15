// meal_train.router.ts
import { Router } from 'express';
import { MealTrainController } from '../controllers/meal_train.controller';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();

// עבור טבלת meal_trains
router.get('/meal-trains', MealTrainController.getAllMealTrains);
router.post('/meal-trains', MealTrainController.createMealTrain);
router.put('/meal-trains/:id', MealTrainController.updateMealTrain); // עדכון רכבת הארוחות

// עבור טבלת meal_train_dates
router.get('/meal-train-dates', MealTrainController.getAllMealTrainDates);
router.post('/meal-train-dates', MealTrainController.createMealTrainDate);
router.get('/meal-train-dates/volunteers/:meal_train_id', MealTrainController.getVolunteerCountByMealTrainId); // קבלת כמות מתנדבים
router.post('/meal-train-dates/send-update/:meal_train_id', MealTrainController.sendUpdateToVolunteers); // שליחת עדכון למתנדבים
router.post('/meal-train-dates/volunteer/:meal_train_date_id', MealTrainController.volunteerForDate); // נתיב להתנדבות לתאריך

import express from 'express';


router.get('/:userId',authMiddleware, MealTrainController.getAllMealTrains);


export default router;
