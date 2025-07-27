import express from 'express';
import {  MealTrainController } from '../controllers/meal_train.controller';
import { authMiddleware } from '../middlewares/authMiddleware';
import multer from 'multer';
const router = express.Router();
const upload=multer({dest:'uploads/'})

router.get('/',authMiddleware, MealTrainController.getMealTrains);

router.post('/',authMiddleware,
      upload.single('Image'),
       MealTrainController.createMealTrainController);

router.get('/my/:mealTrainId', authMiddleware, MealTrainController.getMyMealTrainById);
router.get('/:mealTrainId', authMiddleware, MealTrainController.getMealTrainById);

export default router;