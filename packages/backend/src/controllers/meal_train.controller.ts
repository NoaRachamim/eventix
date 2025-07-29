import { Request, Response } from 'express';
import { addMealTrainDateService, getMealTrainById, getMealTrainDatesByTrainId, getMealTrainsForUser } from '../services/meal_train.service';
export const MealTrainController = {
  getMealTrains: async (req: Request, res: Response) => {
    try {
      const userId = (req as any).user.userId;
      const mealTrains = await getMealTrainsForUser(userId);
      res.json(mealTrains);
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  },
  getMealTrainById: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;
      const mealTrain = await getMealTrainById(id);
      res.json(mealTrain);
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  }
  , getMealTrainDates: async (req: Request, res: Response) => {
    try {
      const { mealTrainId } = req.params;
      const dates = await getMealTrainDatesByTrainId(mealTrainId);
      // מחזירים רק את מערך התאריכים ללקוח
      console.log('dates:', dates);
      res.json(dates);
    } catch (err) {
      res.status(500).json({ error: (err as Error).message });
    }
  }
  ,
 addMealTrainDateController:async(req: Request, res: Response) =>{
  try {
    console.log('📥 Controller got request');
    const { id } = req.params;
    console.log('📥 Meal Train Date ID:', id);
    const { date, volunteer_name, meal_description, reminder_days,notes,volunteer_user_id,meal_train_id } = req.body;

    await addMealTrainDateService(id, { date, volunteer_name, meal_description, reminder_days , notes, volunteer_user_id, meal_train_id });
    res.status(200).json({ success: true });
  } catch (error) {
    console.error('Error in controller:', error);
    res.status(500).json({ error: 'Something went wrong' });
  }
}


}



