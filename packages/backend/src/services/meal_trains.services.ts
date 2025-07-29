import { supabase } from './database.service';


import { sendMail } from './email.Service';
import {MealTrainDates, MealTrains } from '@eventix/shared';
import { v4 as uuidv4 } from 'uuid';
import { columnMappings, mapKeys } from './column.mapper';
import { createMealTrainDate } from './mealTrainDates.service';
const { toCamel, toSnake } = columnMappings.meal_train;
export async function getMealTrainsForUser(userId: string,userRole: string) {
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
    let allTrains = [...(adminTrains || []), ...volunteerTrains]
        .filter((v, i, a) => a.findIndex(t => t.id === v.id) === i)
        .sort((a, b) => new Date(b.start_date).getTime() - new Date(a.start_date).getTime());

if(userRole==='administator'){
   
    
     const { data: data, error:Error } = await supabase
            .from('meal_trains')
            .select(`* `)
            .order('start_date', { ascending: false });
        if (Error) throw Error;
       allTrains=data;
}

    for (const train of allTrains) {
        const { data: mealTrainDates, error: datesError } = await supabase
            .from('meal_train_dates')
            .select('*')
            .eq('meal_train_id', train.id);

        if (datesError) {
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
export async function getMealTrainById(id: string): Promise<MealTrains | null> {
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

  return mapKeys<MealTrainDates>(data, meal_train_dates as unknown as Record<string, keyof MealTrainDates>);
}
export async function sendMailToVolunteers(mealTrainId: string) {
const { data: mealTrain, error: mealTrainError } = await supabase
        .from('meal_train_dates')
        .select('*')
        .eq('meal_train_id', mealTrainId);

    if (mealTrainError) {
       throw new Error(`Error fetching meal train: ${mealTrainError.message}`);
    }
    if(mealTrain.length!== 0) {
      for (const date of mealTrain) {
  const { data:mail, error: mailError } = await supabase
            .from('users')
             .select('email')
            .eq('id', date.volunteer_user_id)
            .single()
            if (mailError) {
                throw new Error(`Error fetching volunteer email: ${mailError.message}`);
            }
            const { data:admin, error: adminError } = await supabase
            .from('meal_trains')
             .select('users(name)')
            .eq('id', date.meal_train_id)
            .single()
            if (adminError) {
                throw new Error(`Error fetching volunteer email: ${adminError.message}`);
            }
            
            sendMail(mail.email, `תודה על ההתנדבות ב-${date.meal_description}`,
                 `שלום ${date.volunteer_name},\n\nתודה רבה על ההתנדבות שלך ב-${date.meal_description}
                 .\n\nבברכה \n${(admin.users as any).name}`,);

           
}
}
}
