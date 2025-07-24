// ✅ meal_train.service.ts - כולל את הפונקציות החדשות

import { supabase } from './database.service';
import { MealTrains, MealTrainDates } from '@eventix/shared';

const tableNameMealTrains = 'meal_trains';
const tableNameMealTrainDates = 'meal_train_dates';
const tableNameUsers = 'users';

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

  public async getVolunteerCountByMealTrainId(mealTrainId: string): Promise<{ total: number; count: number }> {
    const { data, error } = await supabase
      .from(tableNameMealTrainDates)
      .select('volunteer_user_id')
      .eq('meal_train_id', mealTrainId);

    if (error) throw new Error(error.message);

    const total = data.length;
    const count = data.filter(row => row.volunteer_user_id).length;

    return { total, count };
  }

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

  public async getVolunteerUserIds(mealTrainId: string): Promise<string[]> {
    const { data, error } = await supabase
      .from(tableNameMealTrainDates)
      .select('volunteer_user_id')
      .eq('meal_train_id', mealTrainId);

    if (error) throw new Error(error.message);

    return (data || []).map(r => r.volunteer_user_id).filter(Boolean);
  }

  public async getVolunteerEmails(mealTrainId: string): Promise<string[]> {
    const volunteerIds = await this.getVolunteerUserIds(mealTrainId);

    const { data: users, error } = await supabase
      .from(tableNameUsers)
      .select('email')
      .in('id', volunteerIds);

    if (error) throw new Error(error.message);

    return users.map(user => user.email);
  }

  public async volunteerForDate(mealTrainDateId: string, userId: string, userName: string): Promise<MealTrainDates> {
    const { data, error } = await supabase
      .from(tableNameMealTrainDates)
      .update({
        volunteer_user_id: userId,
        volunteered: true,
        volunteer_name: userName,
      })
      .match({ id: mealTrainDateId })
      .select()
      .single();

    if (error) throw new Error(error.message);
    return data;
  }

  public async isAdmin(mealTrainId: string, userId: string): Promise<boolean> {
    const { data, error } = await supabase
      .from(tableNameMealTrains)
      .select('admin_user_id')
      .eq('id', mealTrainId)
      .single();

    if (error) throw new Error(error.message);
    return data.admin_user_id === userId;
  }

  public async getMealTrainById(id: string): Promise<MealTrains> {
    const { data, error } = await supabase
      .from(tableNameMealTrains)
      .select('*')
      .eq('id', id)
      .single();
    if (error) throw new Error(error.message);
    return data;
  }

  public async getMealTrainDate(userId: string, mealTrainId: string): Promise<MealTrainDates | null> {
    const { data, error } = await supabase
      .from(tableNameMealTrainDates)
      .select('*')
      .eq('volunteer_user_id', userId)
      .eq('meal_train_id', mealTrainId)
      .single();

    if (error) {
      if (error.code === 'PGRST116') return null;
      throw new Error(error.message);
    }

    return data;
  }

  // ✅ חדש - קבלת מייל לפי מזהה משתמש
  public async mailByIdVolunteer(userId: string): Promise<string> {
    const { data, error } = await supabase
      .from(tableNameUsers)
      .select('email')
      .eq('id', userId)
      .single();
    if (error) throw new Error(error.message);
    return data.email;
  }

  // ✅ חדש - עדכון reminder_days לפי ID
  public async updateReminderDays(id: string, days: number): Promise<MealTrainDates> {
    const { data, error } = await supabase
      .from(tableNameMealTrainDates)
      .update({ reminder_days: days })
      .match({ id })
      .select()
      .single();
    if (error) throw new Error(error.message);
    return data;
  }
}
