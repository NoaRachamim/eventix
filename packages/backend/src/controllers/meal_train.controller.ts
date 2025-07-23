import { Request, Response } from 'express';
import { getMealTrainsForUser } from '../services/meal_train.service';
export const MealTrainController = {
 getMealTrains:async(req: Request, res: Response)=> {
  try {
    const userId = (req as any).user.userId;
    const mealTrains = await getMealTrainsForUser(userId);
    res.json(mealTrains);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
}
} 