import { supabase } from './database.service';
import { sendMail } from './email.Service';

import { BaseResponse, MealTrainDates, MealTrainResponse, MealTrains } from '@eventix/shared';
import { v4 as uuidv4 } from 'uuid';
import { columnMappings, mapKeys } from './column.mapper';
import { createMealTrainDate } from '../services/mealTrainDates.service';
import { log } from 'node:console';
const { toCamel, toSnake } = columnMappings.meal_train;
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
    const { admin_user_id, name, address, start_date, childrens,adults, dietary_info } = mealTrain;

    const { data: admin } = await supabase
      .from('users')
      .select('*')
      .eq('id', admin_user_id)
      .single();
    console.log(`Sending reminder to admin: ${admin?.email} for meal train: ${name}`);

    if (!admin) throw new Error('Admin user not found');

    // await sendMail(
    //   admin.email,
    //   `תזכורת: רכבת הארוחות "${name}" מתחילה בעוד 3 ימים`,
    //   `שלום ${admin.name},\n\nרכבת הארוחות "${name}" תתחיל ב-${start_date} בכתובת ${address}.\nמבוגרים: ${adults} וילדים:${childrens}\nמידע תזונתי: ${dietary_info}\n\nבהצלחה!`
    // );
const language = admin.language === 'he' ? 'he' : 'en';

const subject =
  language === 'he'
    ? `תזכורת: רכבת הארוחות "${name}" מתחילה בעוד 3 ימים`
    : `Reminder: The meal train "${name}" starts in 3 days`;

const body =
  language === 'he'
    ? `שלום ${admin.name},\n\nרכבת הארוחות "${name}" תתחיל ב-${start_date} בכתובת ${address}.\nמבוגרים: ${adults} וילדים: ${childrens}\nמידע תזונתי: ${dietary_info}\n\nבהצלחה!`
    : `Hello ${admin.name},\n\nThe meal train "${name}" will start on ${start_date} at ${address}.\nAdults: ${adults}, Children: ${childrens}\nDietary info: ${dietary_info}\n\nGood luck!`;
console.log("!!!!!!---Sending email to admin:", admin.email, "Subject:", subject, "Body:", body);
await sendMail(
  admin.email,
  subject,
  body,
 // language // אם sendMail שלך תומכת בפרמטר שפה – את מעבירה אותו כאן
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

      // await sendMail(
      //   user.email,
      //   `תזכורת: רכבת הארוחות "${date.meal_description}" בעוד ${date.reminder_days} ימים`,
      //   `שלום ${user.name},\n\nהתחייבת ליום ${date.date}.\nהערות: ${date.notes || 'אין'}\n\nבהצלחה!`
      // );
      const language = user.language === 'he' ? 'he' : 'en';

const subject =
  language === 'he'
    ? `תזכורת: רכבת הארוחות "${date.meal_description}" בעוד ${date.reminder_days} ימים`
    : `Reminder: The meal train "${date.meal_description}" is in ${date.reminder_days} days`;

const body =
  language === 'he'
    ? `שלום ${user.name},\n\nהתחייבת ליום ${date.date}.\nהערות: ${date.notes || 'אין'}\n\nבהצלחה!`
    : `Hello ${user.name},\n\nYou committed to ${date.date}.\nNotes: ${date.notes || 'None'}\n\nGood luck!`;

await sendMail(
  user.email,
  subject,
  body,
  //language // אם sendMail שלך תומכת בפרמטר שפה – זה יעביר RTL או LTR אוטומטית
);
    }
  }
}

export async function getMealTrainDatesByTrainId(mealTrainId: string): Promise<any[]> {
  const { data, error } = await supabase
    .from('meal_train_dates')
    .select('*') // בוחרים רק את העמודה date
    .eq('meal_train_id', mealTrainId)
    .order('date', { ascending: true });
  if (error) throw error;
  // מחזירים רק את הערכים של התאריכים כמערך פשוט
  return data || [];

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

  dates.map(x => {
    const i: Omit<MealTrainDates, 'id'> = {
      date: x,
      volunteerUserId: null,
      volunteerName: "",
      mealDescription: "",
      mealTrainId: meal_train_id,
      notes: "",
      reminderDays: 1,
      createdAt: new Date()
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
  console.log("getMealTrainById", id);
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

