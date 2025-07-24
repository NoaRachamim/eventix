import { Request, Response } from 'express';
import { getMealTrainDatesByTrainId, getMealTrainsForUser, sendAdminReminder, sendParticipantsRemindersByPreference} from '../services/meal_trains.service';
export const MealTrainController = {
 getMealTrains:async(req: Request, res: Response)=> {
  try {
    const userId = (req as any).user.userId;
    const mealTrains = await getMealTrainsForUser(userId);
    res.json(mealTrains);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
},
// תזכורת למנהל
  async sendAdminReminder(req: Request, res: Response) {
    try {
      
      await sendAdminReminder();
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // תזכורת למשתתף
  async sendParticipantReminder(req: Request, res: Response) {
    try {
    
      await sendParticipantsRemindersByPreference();
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  async getMealTrainDates(req: Request, res: Response) {
  try {
    const { mealTrainId } = req.params;
    const dates = await getMealTrainDatesByTrainId(mealTrainId);
    res.json(dates); // מחזירים את המערך של האובייקטים
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
},







}