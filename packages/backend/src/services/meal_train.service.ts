import { MealTrains } from '@eventix/shared';
import { columnMappings, mapKeys } from './column.mapper';
import { supabase } from './database.service';
import { sendMail } from './email.Service';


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
// ⬇️ פונקציה חדשה לשליפת meal train לפי ID
export async function getMealTrainById(id: string) {
    const { data, error } = await supabase
        .from('meal_trains')
        .select(`*, users (name)`)
        .eq('id', id)
        .single();

    if (error||!data) throw error;
const fullMappedEvent = mapKeys<MealTrains>(
    data,
    columnMappings.mealTrains.toCamel as Record<string, keyof MealTrains>
  );
    return {
         ...fullMappedEvent,
    adminName: data.users?.name || '',
    };
}

export async function getMealTrainDatesByTrainId(mealTrainId: string): Promise<string[]> {
  const { data, error } = await supabase
    .from('meal_train_dates')
    .select('date') // בוחרים רק את העמודה date
    .eq('meal_train_id', mealTrainId)
    .order('date', { ascending: true });
  if (error) throw error;
  // מחזירים רק את הערכים של התאריכים כמערך פשוט
  return (data || []).map(item => item.date as string);
}


// שליחת תזכורת למנהל 3 ימים לפני
export async function sendAdminReminder(): Promise<void> {
    console.log("---------------------------");// שליפת כל הרכבות
const { data: mealTrains } = await supabase
  .from('meal_trains')
  .select('*');
if (!mealTrains) throw new Error('No meal trains found');
const today = new Date();
const trainsIn3Days = mealTrains.filter((train: any) => {
  const startDate = new Date(train.start_date);
  const diffDays = Math.ceil((startDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
  return diffDays === 3;
});
for (const mealTrain of trainsIn3Days) {
  // כאן תשלוף את המנהל ותשלח מייל
  const { admin_user_id, name, address, start_date, people_count, dietary_info } = mealTrain;
  const { data: admin } = await supabase
    .from('users')
    .select('*')
    .eq('id', admin_user_id)
    .single();
console.log(`Sending reminder to admin: ${admin?.email} for meal train: ${name}`);
  if (!admin) throw new Error('Admin user not found');
  await sendMail(
    admin.email,
    `תזכורת: רכבת הארוחות "${name}" מתחילה בעוד 3 ימים`,
    `שלום ${admin.name},\n\nרכבת הארוחות "${name}" תתחיל ב-${start_date} בכתובת ${address}.\nמספר משתתפים: ${people_count}\nמידע תזונתי: ${dietary_info}\n\nבהצלחה!`
  );
}
}
// שליחת תזכורת למשתתף לפי daysBefore
export async function sendParticipantsRemindersByPreference(): Promise<void> {
  const { data: mealTrainDates } = await supabase
    .from('meal_train_dates')
    .select('*');
  if (!mealTrainDates || mealTrainDates.length === 0) throw new Error('No meal dates found');
  const today = new Date();
  for (const date of mealTrainDates) {
    // נניח שיש שדה days_before שמייצג כמה ימים לפני המשתתף רוצה תזכורת
    const participantDate = new Date(date.date);
    const diffDays = Math.ceil((participantDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays === date.reminder_days) {
      // שליפת פרטי המשתמש
      const { data: user } = await supabase
        .from('users')
        .select('*')
        .eq('id', date.volunteer_user_id)
        .single();
      if (!user) continue;
      await sendMail(
        user.email,
        `תזכורת: רכבת הארוחות "${date.meal_description}" בעוד ${date.reminder_days} ימים`,
        `שלום ${user.name},\n\nהתחייבת ליום ${date.date}.\nהערות: ${date.notes || 'אין'}\n\nבהצלחה!`
      );
    }
  }
}


interface MealDateInput { 
  id?: string; // אם יש ID קיים, אחרת ניצור חדש
  date: string;
  volunteer_name: string;
  meal_description: string;
  reminder_days: number;
  notes?: string;
  volunteer_user_id?: string; // אם יש ID של משתמש מתנדב
}

export async function addMealTrainDateService(
  mealTrainId: string,
  input: MealDateInput
) {
  console.log('📌 addMealTrainDateService started');
  const { data, error } = await supabase
    .from('meal_train_dates')
    .update([{ meal_train_id: mealTrainId, ...input }])
    .eq('id',input.id) // אם יש ID קיים, נעדכן אותו, אחרת ניצור חדש

  if (error) {
    console.error('❌ Supabase insert error:', error);
    throw error;
  }

  // 🟢 הדפסת הנתונים שחזרו בהצלחה
  console.log('✅ Supabase insert success:', data);
  return data;
}






// export async function getMealTrainById(id: string): Promise<MealTrains | null> {
//    console. log("getMealTrainById", id);
//     const { data: mealtain, error } = await supabase
//         .from("meal_trains")
//         .select(`
//         *,
//         meal_train_dates(*)
//       `)
//         .eq('id', id)
//         .single()
//     if (error) {
//         if (error.code === 'PGRST116') return null;
//         throw new Error(error.message);
//     }

//     if (!mealtain) return null;

//     return mapKeys<MealTrains>(mealtain, toCamel as unknown as Record<string, keyof MealTrains>);
// }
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

