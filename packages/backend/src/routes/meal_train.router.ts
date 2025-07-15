import express from 'express';
import {  MealTrainController } from '../controllers/meal_train.controller';
import { authMiddleware } from '../middlewares/authMiddleware';

const router = express.Router();

router.get('/:userId',authMiddleware, MealTrainController.getMealTrains);

export default router;