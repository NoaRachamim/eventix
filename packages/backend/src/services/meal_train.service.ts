//meal_train.service---
import { supabase } from './database.service';
import { MealTrain, MealTrainDate } from '@eventix/shared';
import { sendMail } from './Email.service';

const tableNameMealTrains = 'meal_trains';
const tableNameMealTrainDates = 'meal_train_dates';

export class MealTrainService {
  public async getAllMealTrains(): Promise<MealTrain[]> {
    const { data, error } = await supabase.from(tableNameMealTrains).select('*');
    if (error) throw new Error(error.message);
    return data;
  }

  public async createMealTrain(mealTrain: Omit<MealTrain, 'id'>): Promise<MealTrain> {
    const { data, error } = await supabase
      .from(tableNameMealTrains)
      .insert([mealTrain])
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data;
  }

  public async getAllMealTrainDates(): Promise<MealTrainDate[]> {
    const { data, error } = await supabase.from(tableNameMealTrainDates).select('*');
    if (error) throw new Error(error.message);
    return data;
  }

  public async createMealTrainDate(mealTrainDate: Omit<MealTrainDate, 'id'>): Promise<MealTrainDate> {
    const { data, error } = await supabase
      .from(tableNameMealTrainDates)
      .insert([mealTrainDate])
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data;
  }

  // פונקציה לעדכון MealTrain
  public async updateMealTrain(id: string, updates: Partial<MealTrain>): Promise<MealTrain> {
    const { data, error } = await supabase
      .from(tableNameMealTrains)
      .update(updates)
      .match({ id })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data;
  }

  // פונקציה לשיתוף MealTrain
  public async shareMealTrain(id: string, method: string): Promise<string> {
    const shareLink = `http://yourapp.com/meal-train/${id}`; // קישור שיתוף
    // כאן יש לוגיקה להחזיר קישור שיתוף לפי שיטת השיתוף שנבחרה
    return shareLink; // החזר את הקישור
  }

  // פונקציה לקבלת מיילים של מתנדבים
  public async getVolunteersEmails(mealTrainId: string): Promise<string[]> {
    // לוגיקה לקבלת המיילים מהדאטאבייס
    return []; // החזר את המיילים
  }
}
// פונקציה לשליחת עדכון למתנדבים
export async function sendUpdate(mealTrainId: string, message: string): Promise<void> {
  const mealTrainService = new MealTrainService();
  const emails = await mealTrainService.getVolunteersEmails(mealTrainId);       
    if (emails.length === 0) {  
        throw new Error('No volunteers found for this meal train');
    }

    // כאן יש לוגיקה לשליחת המיילים
   for (const email of emails) {
    await sendMail(email, `Update for Meal Train ${mealTrainId}`, message);
}

      }