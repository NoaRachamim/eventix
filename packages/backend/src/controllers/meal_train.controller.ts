import { Request, Response } from 'express';
import { getMealTrainDate,getMealTrainById, getMealTrainsForUser,addMealTrainDateService, getMealTrainDatesByTrainId } from '../services/meal_train.service';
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
    const { date, volunteer_name, meal_description, reminder_days,notes,volunteer_user_id } = req.body;

    await addMealTrainDateService(id, { date, volunteer_name, meal_description, reminder_days , notes, volunteer_user_id });
    res.status(200).json({ success: true });
  } catch (error) {
    console.error('Error in controller:', error);
    res.status(500).json({ error: 'Something went wrong' });
  }
}
,
getMealTrainById: async (req: Request, res: Response) => {
try
 {    
// מהאימות      
const mealTrainId= req.params.mealTrainId;
const mealTrain = await getMealTrainById(mealTrainId);     
if (! mealTrain) {
        return res.status(404).json({ message: ' mealTrain not found' });
      }
      res.json( mealTrain);
    } 
catch
 (error) {
      console.error(error); res.status(500).json({ message: 'Server error' });}
},
getMyMealTrainById: async (req: Request, res: Response) => {
try
 {    
// מהאימות      
const mealTrainId= req.params.mealTrainId;
 const userId = (req as any).user.userId;
const mealTrain = await getMealTrainDate(userId,mealTrainId);     
if (! mealTrain) {
        return res.status(404).json({ message: ' mealTrain not found' });
      }
      res.json( mealTrain);
    } 
catch
 (error) {
      console.error(error); res.status(500).json({ message: 'Server error' });}
}
}



