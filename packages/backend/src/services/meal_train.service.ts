// meal_train.service.ts
import { supabase } from './database.service';
import { MealTrains, MealTrainDates} from '@eventix/shared'
const tableNameMealTrains = 'meal_trains';
const tableNameMealTrainDates = 'meal_train_dates';
const tableNameUsers = 'users'; // טבלת המשתמשים

export class MealTrainService {
  public async getAllMealTrains(): Promise<MealTrains[]> {
    const { data, error } = await supabase.from(tableNameMealTrains).select('*');
    if (error) throw new Error(error.message);
    return data;
  }

  public async createMealTrain(mealTrain: Omit<MealTrains, 'id'>): Promise<MealTrains> {
    const { data, error } = await supabase
      .from(tableNameMealTrains)
      .insert([mealTrain])
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data;
  }

  public async getAllMealTrainDates(): Promise<MealTrainDates[]> {
    const { data, error } = await supabase.from(tableNameMealTrainDates).select('*');
    if (error) throw new Error(error.message);
    return data;
  }

  public async createMealTrainDate(mealTrainDate: Omit<MealTrainDates, 'id'>): Promise<MealTrainDates> {
    const { data, error } = await supabase
      .from(tableNameMealTrainDates)
      .insert([mealTrainDate])
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data;
  }

  // פונקציה לקבלת כמות המתנדבים לפי מזהה רכבת הארוחות
  public async getVolunteerCountByMealTrainId(mealTrainId: string): Promise<{ total: number; count: number }> {
    const { data, error } = await supabase
      .from(tableNameMealTrainDates)
      .select('volunteer_user_id')
      .eq('meal_train_id', mealTrainId);

    if (error) throw new Error(error.message);

    const total = data.length; // מספר השורות בטבלה
    const count = data.filter(row => row.volunteer_user_id).length; // מספר השורות המלאות ב-volunteer_user_id

    return { total, count };
  }

  // פונקציה לעדכון MealTrain
  public async updateMealTrain(id: string, updates: Partial<MealTrains>): Promise<MealTrains> {
    const { data, error } = await supabase
      .from(tableNameMealTrains)
      .update(updates)
      .match({ id })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data;
  }

  // פונקציה לקבלת מיילים של מתנדבים לפי מזהה רכבת הארוחות
  public async getVolunteerEmails(mealTrainId: string): Promise<string[]> {
    const { data: mealTrainDates, error: mealTrainError } = await supabase
      .from(tableNameMealTrainDates)
      .select('volunteer_user_id')
      .eq('meal_train_id', mealTrainId);

    if (mealTrainError) throw new Error(mealTrainError.message);

    const volunteerIds = mealTrainDates.map(row => row.volunteer_user_id).filter(Boolean); // מסנן את ה-undefined

    const { data: users, error: userError } = await supabase
      .from(tableNameUsers)
      .select('email')
      .in('id', volunteerIds);

    if (userError) throw new Error(userError.message);

    return users.map(user => user.email); // מחזיר את המיילים של המתנדבים
  }

  // פונקציה להתנדבות לתאריך
  public async volunteerForDate(mealTrainDateId: string, userId: string, userName: string): Promise<MealTrainDates> {
    const { data, error } = await supabase
      .from(tableNameMealTrainDates)
      .update({
        volunteer_user_id: userId,
        volunteered: true,
        volunteer_name: userName
      })
      .match({ id: mealTrainDateId })
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data;
  }
  //פונקציה לבדיקה האם המשתמש הנוכחי הוא מנהל רכבת הארוחות
  public async isAdmin(mealTrainId: string, userId: string): Promise<boolean> {
    const { data, error } = await supabase
        .from(tableNameMealTrains)
        .select('admin_user_id')
        .eq('id', mealTrainId)
        .single();

    if (error) throw new Error(error.message);
    
    return data.admin_user_id === userId;
}


}
