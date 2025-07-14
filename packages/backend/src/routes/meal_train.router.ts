import express from 'express';
import { getMealTrains } from '../controllers/meal_train.controller';

const router = express.Router();

router.get('/:userId', getMealTrains);

export default router;