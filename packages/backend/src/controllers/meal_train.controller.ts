//meal_train.controller-------------------------
import { Request, Response } from 'express';
import { MealTrainService } from '../services/meal_train.service';
import { MealTrain, MealTrainDate } from '@eventix/shared';
import { sendMail } from '../services/Email.service';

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
      const mealTrain: MealTrain = req.body;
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
      const mealTrainDate: MealTrainDate = req.body;
      const createdMealTrainDate = await mealTrainService.createMealTrainDate(mealTrainDate);
      res.status(201).json({ success: true, data: createdMealTrainDate });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // פונקציה לעדכון פרטי MealTrain
  updateMealTrain: async (req: Request, res: Response) => {
    try {
      const mealTrainId = req.params.id; // קח את ה-ID מהפרמטרים של הבקשה
      const mealTrainUpdates: Partial<MealTrain> = req.body; // קח את הנתונים מהגוף של הבקשה
      const updatedMealTrain = await mealTrainService.updateMealTrain(mealTrainId, mealTrainUpdates);
      res.json({ success: true, data: updatedMealTrain });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // פונקציה לשיתוף MealTrain
  shareMealTrain: async (req: Request, res: Response) => {
    try {
      const mealTrainId = req.params.id; // קח את ה-ID מהפרמטרים של הבקשה
      const shareMethod = req.body.method; // קח את שיטת השיתוף מהגוף של הבקשה
      const shareLink = await mealTrainService.shareMealTrain(mealTrainId, shareMethod);
      res.json({ success: true, data: shareLink });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // פונקציה לשליחת עדכון
  sendUpdate: async (req: Request, res: Response) => {
    try {
      const mealTrainId = req.params.id; // קח את ה-ID מהפרמטרים של הבקשה
      const message = req.body.message; // קח את ההודעה מהגוף של הבקשה

      const volunteersEmails = await mealTrainService.getVolunteersEmails(mealTrainId);
      
      if (volunteersEmails.length === 0) {
        throw new Error('No volunteers found for this meal train');
      }

      // שליחת המיילים
      for (const email of volunteersEmails) {
        await sendMail(email, `Update for Meal Train ${mealTrainId}`, message);
      }

      res.json({ success: true, message: 'Emails sent successfully' });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },
};