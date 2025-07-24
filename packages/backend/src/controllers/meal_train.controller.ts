// ✅ meal_train.controller.ts 

import { Request, Response } from 'express';
import { MealTrainService } from '../services/meal_train.service';
import { MealTrains, MealTrainDates } from '@eventix/shared';
import { sendMail } from '../services/email.Service';
const mealTrainService = new MealTrainService();

export const MealTrainController = {
  getAllMealTrains: async (req: Request, res: Response) => {
    try {
      const mealTrains = await mealTrainService.getAllMealTrains();
      res.json({ success: true, data: mealTrains });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  createMealTrain: async (req: Request, res: Response) => {
    try {
      const mealTrain: MealTrains = req.body;
      const createdMealTrain = await mealTrainService.createMealTrain(mealTrain);
      res.status(201).json({ success: true, data: createdMealTrain });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  getAllMealTrainDates: async (req: Request, res: Response) => {
    try {
      const mealTrainDates = await mealTrainService.getAllMealTrainDates();
      res.json({ success: true, data: mealTrainDates });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  createMealTrainDate: async (req: Request, res: Response) => {
    try {
      const mealTrainDate: MealTrainDates = req.body;
      const createdMealTrainDate = await mealTrainService.createMealTrainDate(mealTrainDate);
      res.status(201).json({ success: true, data: createdMealTrainDate });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  getVolunteerCountByMealTrainId: async (req: Request, res: Response) => {
    const { meal_train_id } = req.params;
    try {
      const { total, count } = await mealTrainService.getVolunteerCountByMealTrainId(meal_train_id);
      res.json({ success: true, total, count });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  getVolunteerUserIds: async (req: Request, res: Response) => {
    const { meal_train_id } = req.params;
    try {
      const userIds = await mealTrainService.getVolunteerUserIds(meal_train_id);
      res.json({ success: true, data: userIds });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  updateMealTrain: async (req: Request, res: Response) => {
    const { id } = req.params;
    const updates = req.body;
    try {
      const updatedMealTrain = await mealTrainService.updateMealTrain(id, updates);
      res.json({ success: true, data: updatedMealTrain });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  sendUpdateToVolunteers: async (req: Request, res: Response) => {
    const { meal_train_id } = req.params;
    const { message } = req.body;
    try {
      const emails = await mealTrainService.getVolunteerEmails(meal_train_id);
      for (const email of emails) {
        await sendMail(email, 'עדכון רכבת הארוחות', message);
      }
      res.json({ success: true, message: 'Updates sent to volunteers.' });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  volunteerForDate: async (req: Request, res: Response) => {
    const { meal_train_date_id } = req.params;
    const { userId, userName } = req.body;
    try {
      const updatedMealTrainDate = await mealTrainService.volunteerForDate(meal_train_date_id, userId, userName);
      res.json({ success: true, data: updatedMealTrainDate });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },
 getVolunteerEmailById: async (req: Request, res: Response) => {
    const { user_id } = req.params;
    try {
      const email = await mealTrainService.mailByIdVolunteer(user_id);
      res.json({ success: true, email });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  updateReminderDays: async (req: Request, res: Response) => {
    const { meal_train_date_id } = req.params;
    const { days } = req.body;
    try {
      const updated = await mealTrainService.updateReminderDays(meal_train_date_id, days);
      res.json({ success: true, data: updated });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },
  // בדיקה אם המשתמש הוא מנהל רכבת הארוחות

  checkIfAdmin: async (req: Request, res: Response) => {
    const { meal_train_id } = req.params;
    const userId = (req as any).user.userId;
    try {
      const isAdmin = await mealTrainService.isAdmin(meal_train_id, userId);
      res.json({ success: true, isAdmin });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },
 
  getMealTrainById: async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
      const mealTrain = await mealTrainService.getMealTrainById(id);
      res.json({ success: true, data: mealTrain });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  getMyMealTrainById: async (req: Request, res: Response) => {
    try {
      const mealTrainId = req.params.mealTrainId;
      const userId = (req as any).user.userId;
      const mealTrain = await mealTrainService.getMealTrainDate(userId, mealTrainId);
      if (!mealTrain) {
        return res.status(404).json({ message: 'mealTrain not found' });
      }
      res.json(mealTrain);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Server error' });
    }
  },
};