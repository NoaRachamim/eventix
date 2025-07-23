import { supabase } from './database.service';
import { BaseResponse, MealTrainDates, MealTrainResponse, MealTrains } from '@eventix/shared';
import { v4 as uuidv4 } from 'uuid';
import { columnMappings, mapKeys } from './column.mapper';
import { createMealTrainDate } from './mealTrainDates.service';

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
export interface CreateMealTrainInput {
    name: string;
    address: string;
    start_date: string;       // "YYYY-MM-DD"
    end_date: string;         // "YYYY-MM-DD"
    adults: number;
    childrens: number;
    dietary_info: string;
    delivery_time: string;
    admin_user_id: string;
    reminder_days: number;
}
const { toCamel, toSnake } = columnMappings.meal_train;

export async function createMealTrain(mealtrain: Omit<MealTrains, 'id'>): Promise<MealTrains> {
  const shareToken = uuidv4();

  const snakeCaseMeal = mapKeys(mealtrain, toSnake);
  const { data, error } = await supabase
    .from('meal_trains')
    .insert([snakeCaseMeal])
    .select()
    .single();

  if (error) {
    throw new Error('Failed to create meal train: ' + error.message);
  }

  const mealTrain = mapKeys<MealTrains>(
    data,
    toCamel as unknown as Record<string, keyof MealTrains>
  );
    const meal_train_id = mealTrain.id;

    // 2. יוצרים את טווח התאריכים
    const dates: Date[] = generateDateRange(mealtrain.startDate, mealtrain.endDate);
//  date: 'date',
//   volunteerUserId: 'volunteer_user_id',
//   volunteerName: 'volunteer_name',
//   mealDescription:'meal_description',
//   notes: 'notes',
//   reminderDays:'reminder_days',
//   createdAt: 'created_at'
dates.map(x=>{
    const i:Omit<MealTrainDates, 'id'>={
        date:x,
        volunteerUserId:null,
          volunteerName:"",
          mealDescription:"",
      mealTrainId:meal_train_id,
      notes:"",
      reminderDays:1,
      createdAt:new Date()
    }
      createMealTrainDate(i)
})
    return mealTrain;
}

// פונקציית עזר: מייצרת מערך תאריכים בין start ל־end כולל, בפורמט Date
function generateDateRange(start: Date, end: Date): Date[] {
  const result: Date[] = [];
  const current = new Date(start);
  const last = new Date(end);

  while (current <= last) {
    result.push(new Date(current)); // הוספת עותק חדש כדי לא לשתף את אותו האובייקט
    current.setDate(current.getDate() + 1);
  }

  return result;
}
