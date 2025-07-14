import { Request, Response } from 'express';
import { getMealTrainsForUser } from '../services/meal_trains.sevice';

export async function getMealTrains(req: Request, res: Response) {
  try {
    const userId = req.params.userId;
    const mealTrains = await getMealTrainsForUser(userId);
    res.json(mealTrains);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
}