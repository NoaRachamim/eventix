import { supabase } from './database.service';
import { columnMappings, mapKeys } from './column.mapper';
import { UUID } from "crypto";

const tableName = 'user_activity';
const { toSnake } = columnMappings.userActivity;

// export async function addUserActivity(appName: string, userId: UUID): Promise<any> {
//   const activityData = mapKeys(
//     { app_name: appName, user_id: userId },
//     toSnake
//   );

//   const { data, error } = await supabase
//     .from(tableName)
//     .insert([activityData])
//     .select()
//     .single();

//   if (error) throw new Error(`Error inserting data: ${error.message}`);
//   if (!data) throw new Error('Failed to create user activity');

//   return data;
// }
export async function addUserActivity(appName: string, userId: UUID, activityDate?: string): Promise<any> {
  const baseData = {
    app_name: appName,
    user_id: userId,
  };

  // מוסיפים activity_date רק אם הוא נשלח
  const fullData = activityDate
    ? { ...baseData, activity_date: activityDate }
    : baseData;

  const activityData = mapKeys(fullData, toSnake);

  const { data, error } = await supabase
    .from(tableName)
    .insert([activityData])
    .select()
    .single();

  if (error) throw new Error(`Error inserting data: ${error.message}`);
  if (!data) throw new Error('Failed to create user activity');

  return data;
}

// ✅ פונקציה חדשה: שליפת משתמשים פעילים לפי אפליקציה וחודש
// export async function getUserAcquisitionAnalytics(): Promise<any[]> {
//   const { data, error } = await supabase
//     .from(tableName)
//     .select('user_id, app_name, activity_date');

//   if (error) throw new Error(`Error fetching user activity: ${error.message}`);
//   if (!data) throw new Error('No data returned from Supabase');

//   // יוצרים מבנה קבוצות לפי חודש ואפליקציה
//   const grouped: { [month: string]: { [appName: string]: Set<string> } } = {};

//   data.forEach((row) => {
//     const date = new Date(row.activity_date);
//     const month = `${date.getFullYear()}-${(date.getMonth() + 1).toString().padStart(2, '0')}`;
//     const app = row.app_name;

//     if (!grouped[month]) grouped[month] = {};
//     if (!grouped[month][app]) grouped[month][app] = new Set();

//     grouped[month][app].add(row.user_id);
//   });

//   // הופכים למערך של אובייקטים
//   const result: { month: string; app_name: string; active_users: number }[] = [];

//   for (const month in grouped) {
//     for (const app in grouped[month]) {
//       result.push({
//         month,
//         app_name: app,
//         active_users: grouped[month][app].size
//       });
//     }
//   }

//   return result;
// }

export async function getUserAcquisitionAnalytics(): Promise<any[]> {
  const today = new Date();
  const oneYearAgo = new Date(today);
  oneYearAgo.setFullYear(today.getFullYear() - 1);

  const { data, error } = await supabase
    .from(tableName)
    .select('user_id, app_name, activity_date')
    .gte('activity_date', oneYearAgo.toISOString().split('T')[0])
    .lte('activity_date', today.toISOString().split('T')[0]);

  if (error) throw new Error(`Error fetching user activity: ${error.message}`);
  if (!data) throw new Error('No data returned from Supabase');

  // עיבוד לפי חודש ואפליקציה
  const grouped: { [month: string]: { [appName: string]: Set<string> } } = {};

  data.forEach((row) => {
    const date = new Date(row.activity_date);
    const month = `${date.getFullYear()}-${(date.getMonth() + 1)
      .toString()
      .padStart(2, '0')}`;
    const app = row.app_name;

    if (!grouped[month]) grouped[month] = {};
    if (!grouped[month][app]) grouped[month][app] = new Set();

    grouped[month][app].add(row.user_id);
  });

  const result: { month: string; app_name: string; active_users: number }[] = [];

  for (const month in grouped) {
    for (const app in grouped[month]) {
      result.push({
        month,
        app_name: app,
        active_users: grouped[month][app].size,
      });
    }
  }

  return result;
}


