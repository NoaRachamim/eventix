// meal_train.controller.ts
import { Request, Response } from 'express';
import { MealTrainService } from '../services/meal_train.service';
import { MealTrains, MealTrainDates } from '@eventix/shared';
import { sendMail } from '../services/email.Service';
; // פונקציה לבדוק אם המשתמש הוא מנהל

const mealTrainService = new MealTrainService();
import { getMealTrainById, getMealTrainDate, getMealTrainsForUser } from '../services/meal_train.service';
export const MealTrainController = {
  // קבלת כל רכבות הארוחות
  getAllMealTrains: async (req: Request, res: Response) => {
    try {
      const mealTrains = await mealTrainService.getAllMealTrains();
      res.json({ success: true, data: mealTrains });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // יצירת רכבת ארוחות חדשה
  createMealTrain: async (req: Request, res: Response) => {
    try {
      const mealTrain: MealTrains = req.body;
      const createdMealTrain = await mealTrainService.createMealTrain(mealTrain);
      res.status(201).json({ success: true, data: createdMealTrain });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // קבלת כל תאריכי רכבות הארוחות
  getAllMealTrainDates: async (req: Request, res: Response) => {
    try {
      const mealTrainDates = await mealTrainService.getAllMealTrainDates();
      res.json({ success: true, data: mealTrainDates });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // יצירת תאריך רכבת ארוחות חדשה
  createMealTrainDate: async (req: Request, res: Response) => {
    try {
      const mealTrainDate: MealTrainDates = req.body;
      const createdMealTrainDate = await mealTrainService.createMealTrainDate(mealTrainDate);
      res.status(201).json({ success: true, data: createdMealTrainDate });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // פונקציה לקבלת מידע על כמות המתנדבים
  getVolunteerCountByMealTrainId: async (req: Request, res: Response) => {
    const { meal_train_id } = req.params; // קבלת מזהה רכבת הארוחות מהפרונט
    try {
      const { total, count } = await mealTrainService.getVolunteerCountByMealTrainId(meal_train_id);
      res.json({ success: true, total, count });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // פונקציה לעדכון פרטי רכבת הארוחות
  updateMealTrain: async (req: Request, res: Response) => {
    const { id } = req.params; // קבלת מזהה רכבת הארוחות לעדכון
    const updates = req.body; // קבלת הנתונים החדשים מהפרונט
    try {
      const updatedMealTrain = await mealTrainService.updateMealTrain(id, updates);
      res.json({ success: true, data: updatedMealTrain });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // פונקציה לשליחת עדכון למתנדבים
  sendUpdateToVolunteers: async (req: Request, res: Response) => {
    const { meal_train_id } = req.params; // קבלת מזהה רכבת הארוחות
    const { message } = req.body; // קבלת תוכן המייל מהפרונט
    try {
      const emails = await mealTrainService.getVolunteerEmails(meal_train_id);
      // שליחת המיילים למתנדבים
      for (const email of emails) {
        await sendMail(email, 'עדכון רכבת הארוחות', message); // שימוש בתוכן המייל מהפרונט
      }
      res.json({ success: true, message: 'Updates sent to volunteers.' });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  // פונקציה להתנדבות לתאריך
  volunteerForDate: async (req: Request, res: Response) => {
    const { meal_train_date_id } = req.params; // קבלת מזהה תאריך רכבת הארוחות
    const { userId, userName } = req.body; // קבלת מזהה המתנדב ושמו מהבקשה
    try {
      const updatedMealTrainDate = await mealTrainService.volunteerForDate(meal_train_date_id, userId, userName);
      res.json({ success: true, data: updatedMealTrainDate });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },
   getMealTrains:async(req: Request, res: Response)=> {
  try {
    const userId = (req as any).user.userId;
    const mealTrains = await getMealTrainsForUser(userId);
    res.json(mealTrains);
  } catch (err) {
    res.status(500).json({ error: (err as Error).message });
  }
},
// פונקציה לבדוק אם המשתמש הוא מנהל
checkIfAdmin: async (req: Request, res: Response) => {
    const { meal_train_id } = req.params; // קבלת מזהה רכבת הארוחות
    const userId = (req as any).user.userId; // קבלת מזהה המשתמש הנוכחי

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



