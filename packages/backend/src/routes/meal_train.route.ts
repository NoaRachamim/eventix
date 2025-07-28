import express from 'express';
import {  MealTrainController } from '../controllers/meal_train.controller';
import { authMiddleware } from '../middlewares/authMiddleware';
const router = express.Router();
router.get('/',authMiddleware, MealTrainController.getMealTrains);
router.get('/my/:mealTrainId', authMiddleware, MealTrainController.getMyMealTrainById);
router.get('/:mealTrainId', authMiddleware, MealTrainController.getMealTrainById);
router.get('/with-volunteers', authMiddleware, MealTrainController.getWithVolunteers);
export default router;



// import express from 'express';
// import {  MealTrainController } from '../controllers/meal_train.controller';
// import { authMiddleware } from '../middlewares/authMiddleware';

// const router = express.Router();

// router.get('/',authMiddleware, MealTrainController.getMealTrains);
// router.get('/my/:mealTrainId', authMiddleware, MealTrainController.getMyMealTrainById);
// router.get('/:mealTrainId', authMiddleware, MealTrainController.getMealTrainById);
// router.get('/with-volunteers', authMiddleware, MealTrainController.getWithVolunteers);
// export default router;