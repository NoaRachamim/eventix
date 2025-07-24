// ✅ meal_train.router.ts - כולל הכל עם הנתיבים החדשים

import { Router } from 'express';
import { MealTrainController } from '../controllers/meal_train.controller';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = Router();

// 🔒 נתיבים מאובטחים למשתמשים
router.get('/my/:mealTrainId', authMiddleware, MealTrainController.getMyMealTrainById);
router.get('/:mealTrainId', authMiddleware, MealTrainController.getMealTrainById);

// 🗂 טבלת meal_trains
router.get('/meal-trains', MealTrainController.getAllMealTrains);
router.post('/meal-trains', MealTrainController.createMealTrain);
router.put('/meal-trains/:id', MealTrainController.updateMealTrain);
router.get('/meal-trains/check-admin/:meal_train_id', MealTrainController.checkIfAdmin);
router.get('/meal-trains/:id', MealTrainController.getMealTrainById);

// 📆 טבלת meal_train_dates
router.get('/meal-train-dates', MealTrainController.getAllMealTrainDates);
router.post('/meal-train-dates', MealTrainController.createMealTrainDate);
router.get('/meal-train-dates/volunteers/:meal_train_id', MealTrainController.getVolunteerCountByMealTrainId);
router.post('/meal-train-dates/send-update/:meal_train_id', MealTrainController.sendUpdateToVolunteers);
router.post('/meal-train-dates/volunteer/:meal_train_date_id', MealTrainController.volunteerForDate);
router.put('/meal-train-dates/reminder/:meal_train_date_id', MealTrainController.updateReminderDays);

router.get('/meal-train-dates/volunteer-users/:meal_train_id', MealTrainController.getVolunteerUserIds);
//טבלאות שונות
router.get('/users/email/:user_id',  MealTrainController.getVolunteerEmailById);

export default router;
