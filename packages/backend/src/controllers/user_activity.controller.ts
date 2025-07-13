// import { Request, Response } from 'express';
// import { addUserActivity } from "../services/user_activity.service";

// export const userActinityController = {

// addUserActivity: async (req: Request, res: Response) => {

//     try {
//         const { appName, userId } = req.body;
//       // קריאה לשירות להוסיף את הנתונים
//       const result = await addUserActivity(appName, userId);
//       res.status(200).json({ message: 'Activity added successfully', data: result });
//     } catch (error: any) {
//       res.status(500).json({ error: error.message });
//     }
//   },

// };

import { Request, Response } from 'express';
import {
  addUserActivity,
  getUserAcquisitionAnalytics
} from "../services/user_activity.service";

export const userActinityController = {
  addUserActivity: async (req: Request, res: Response) => {
    try {
      const { appName, userId, activityDate } = req.body; // ✅ נוספה activityDate
      const result = await addUserActivity(appName, userId, activityDate); // ✅ מועברת לשירות
      res.status(200).json({ message: 'Activity added successfully', data: result });
    } catch (error: any) {
      console.error('Add user activity failed:', error);
      res.status(500).json({ error: error.message });
    }
  },

  getUserAcquisitionAnalytics: async (req: Request, res: Response) => {
    try {
      const data = await getUserAcquisitionAnalytics();
      res.status(200).json(data);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }
};
