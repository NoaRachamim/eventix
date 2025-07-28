import { supabase } from './database.service';
import dayjs from 'dayjs';
import { columnMappings, mapKeys } from './column.mapper'
import { MealTrains } from '@eventix/shared';
const { toCamel } = columnMappings.events;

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


//////////////

export const getMealTrainWithVolunteers = async (): Promise<number> => {
  const startOfMonth = dayjs().startOf('month').toISOString();
  const endOfMonth = dayjs().endOf('month').toISOString();
try{
  const { data,count, error } = await supabase
    .from('meal_train_dates')
    .select('id', { count: 'exact' })
    .not('volunteer_user_id', 'is', null)
    .gte('created_at', startOfMonth)
    .lte('created_at', endOfMonth);

  if (error) throw new Error(error.message);
  return count || 0;
}catch (error) {
    console.error('Error fetching meal train with volunteers:', error);
    throw error;
  }
};


///////////////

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




// //////////////

// export const getMealTrainWithVolunteers = async (): Promise<number> => {
//   const startOfMonth = dayjs().startOf('month').toISOString();
//   const endOfMonth = dayjs().endOf('month').toISOString();

//   const { count, error } = await supabase
//     .from('meal_train_dates')
//     .select('id', { count: 'exact' })
//     .not('volunteer_user_id', 'is', null)
//     .gte('created_at', startOfMonth)
//     .lte('created_at', endOfMonth);

//   if (error) throw new Error(error.message);
//   return count || 0;
// };
