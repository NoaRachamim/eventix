// meal_train.service.ts
import { supabase } from './database.service';
import {  MealTrainDates} from '@eventix/shared'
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
public async getMealTrainById(id: string): Promise<MealTrains> {
    const { data, error } = await supabase
      .from(tableNameMealTrains)
      .select('*')
      .eq('id', id)
      .single();
    if (error) throw new Error(error.message);
    return data;
  }

}

export async function getMealTrainsForUser(userId: string) {
    // שליפת כל ה-meal_train_id שבהם המשתמש מתנדב
    const { data: volunteerDates } = await supabase
        .from('meal_train_dates')
        .select('meal_train_id')
        .eq('volunteer_user_id', userId);
      
    const volunteerTrainIds = volunteerDates?.map((row: any) => row.meal_train_id) || [];
    // שליפת כל ה-meal trains שהמשתמש אדמין בהם
    const { data: adminTrains, error: adminError } = await supabase
        .from('meal_trains')
        .select(`  * `)
        .eq('admin_user_id', userId);
    if (adminError) throw adminError;
    // שליפת כל ה-meal trains שהמשתמש מתנדב בהם
    let volunteerTrains: any[] = [];
    if (volunteerTrainIds.length) {
        const { data: vData, error: vError } = await supabase
            .from('meal_trains')
            .select(`* `)
            .in('id', volunteerTrainIds);
        if (vError) throw vError;
        volunteerTrains = vData || [];
    }
    // איחוד ומיון (הסרת כפילויות)
    const allTrains = [...(adminTrains || []), ...volunteerTrains]
        .filter((v, i, a) => a.findIndex(t => t.id === v.id) === i)
        .sort((a, b) => new Date(b.start_date).getTime() - new Date(a.start_date).getTime());
        for(const train of allTrains) {
            
        const { data: mealTrainDates, error: datesError } = await supabase
    .from('meal_train_dates')
    .select('*')
    .eq('meal_train_id', train.id);
        
if (datesError){
     throw datesError;
     
}

const startDate = new Date((train as any).start_date);
const endDate = new Date((train as any).end_date);
const timeDifference = endDate.getTime() - startDate.getTime();
const totalDates = Math.ceil(timeDifference / (1000 * 3600 * 24)) + 1; // הוסף 1 כדי לכלול את היום הראשון


const bookedDates = mealTrainDates.filter(date => date.volunteer_user_id !== null).length;
const availableDates = totalDates - bookedDates;
        train.progress = {
            total_dates: totalDates,
            booked_dates: bookedDates,
            available_dates: availableDates 
        }    
    }     
    // שליפת שמות אדמינים
    const adminIds = [...new Set(allTrains.map((m: any) => m.admin_user_id))];
    const { data: admins } = await supabase
        .from('users')
        .select('id, name')
        .in('id', adminIds);
    // מיפוי סופי עם role
    const result = allTrains.map((m: any) => {
        let role = 'viewer';
        if (m.admin_user_id === userId) role = 'admin';
        else if (volunteerTrainIds.includes(m.id)) role = 'volunteer';
        return {
            ...m,
            admin_name: admins?.find((a: any) => a.id === m.admin_user_id)?.name || '',
            role,
        };
    });
    return result;
}





import { columnMappings, mapKeys } from './column.mapper'
import { MealTrains } from '@eventix/shared';
const { toCamel } = columnMappings.events;

export async function getMealTrainById(id: string): Promise<MealTrains | null> {
   console. log("getMealTrainById", id);
    const { data: mealtain, error } = await supabase
        .from("meal_trains")
        .select(`
        *,
        meal_train_dates(*)
      `)
        .eq('id', id)
        .single()
    if (error) {
        if (error.code === 'PGRST116') return null;
        throw new Error(error.message);
    }

    if (!mealtain) return null;

    return mapKeys<MealTrains>(mealtain, toCamel as unknown as Record<string, keyof MealTrains>);
}
export async function getMealTrainDate(volunteerUserId: string, mealTrainDateId: string) {
  
  const { data, error } = await supabase
    .from('meal_train_dates')
    .select(`
      id, 
      date, 
      meal_train_id, 
      meal_description, 
      notes, 
      volunteer_name,
      meal_trains (
        name,
        address,
        start_date,
        end_date,
        dietary_info
      )
    `)
    .eq('volunteer_user_id', volunteerUserId)
    .eq('meal_train_id', mealTrainDateId)
    .single(); // מחזיר אובייקט יחיד במקום מערך

  if (error) {
    console.error('Error fetching specific meal train date:', error);
    return null;
  }

  return data;
}

