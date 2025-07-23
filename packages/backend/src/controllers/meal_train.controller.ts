import { Request, Response } from 'express';
import { getMealTrainsForUser} from '../services/meal_trains.sevice';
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
  // async sendAdminReminder(req: Request, res: Response) {
  //   try {
  //     const { mealTrainId } = req.params;
  //     await sendAdminReminder(mealTrainId);
  //     res.json({ success: true });
  //   } catch (error: any) {
  //     res.status(500).json({ success: false, error: error.message });
  //   }
  // },

  // // תזכורת למשתתף
  // async sendParticipantReminder(req: Request, res: Response) {
  //   try {
  //     const { mealTrainId, userId, daysBefore } = req.body;
  //     await sendParticipantReminder(mealTrainId, userId, daysBefore);
  //     res.json({ success: true });
  //   } catch (error: any) {
  //     res.status(500).json({ success: false, error: error.message });
  //   }
  // }
}