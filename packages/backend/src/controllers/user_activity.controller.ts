import { Request, Response } from 'express';
import { addUserActivity } from "../services/user_activity.service";

export const userActinityController = {

addUserActivity: async (req: Request, res: Response) => {
  
    try {
        const { appName, userId } = req.body;
      // קריאה לשירות להוסיף את הנתונים
      const result = await addUserActivity(appName, userId);
      res.status(200).json({ message: 'Activity added successfully', data: result });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  },
  
};