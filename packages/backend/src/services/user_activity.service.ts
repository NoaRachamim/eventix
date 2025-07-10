import { UUID } from "crypto";
import { columnMappings, mapKeys } from './column.mapper';
import { supabase } from './database.service';

const tableName = 'user_activity';
const { toCamel, toSnake } = columnMappings.userActivity;

export async function addUserActivity(appName: string, userId: UUID): Promise<any> {
    const activityData = mapKeys(
        { app_name: appName, user_id: userId },
        toSnake
    );
    const { data, error } = await supabase
        .from('user_activity')
        .insert([activityData])
        .select()
        .single();
    if (error) throw new Error(`Error inserting data: ${error.message}`);
    if (!data) throw new Error('Failed to create user activity');
    return data; // מחזירים את הנתונים שהוזנו
};

export async function getMonthlyActiveUsersByApp(): Promise<any> {
    const currentDate = new Date();
    // הגדרת תחום הזמן לחודש הנוכחי
    const startOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).toISOString();
    const endOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).toISOString();
    // שליפה של כל הנתונים בטווח התאריכים
    const { data, error } = await supabase
      .from('user_activity')
      .select('app_name, user_id, activity_date')
      .gte('activity_date', startOfMonth)  // תאריך אחרי תחילת החודש
      .lte('activity_date', endOfMonth);   // תאריך לפני סוף החודש
    if (error){ 
      console.error('Supabase error:', error);
      throw new Error(error.message);  // הדפסת שגיאה ספציפית

    }
    if (!data) throw new Error('No data found');
    // יצירת אובייקט שמרכז את הנתונים לפי אפליקציה והשתמש ב-Set כדי לשמור על משתמשים ייחודיים לכל אפליקציה
    const activeUsersByApp: { [key: string]: Set<string> } = {};
    // עיבוד הנתונים והוספת המשתמשים לכל אפליקציה
    data.forEach((row) => {
      if (!activeUsersByApp[row.app_name]) {
        activeUsersByApp[row.app_name] = new Set();
      }
      activeUsersByApp[row.app_name].add(row.user_id); // מוסיף את user_id לערך הייחודי עבור כל אפליקציה
    });
    // המרת ה-Set למספר המשתמשים לכל אפליקציה
    const result = Object.keys(activeUsersByApp).reduce((acc: { [key: string]: number }, appName) => {
      acc[appName] = activeUsersByApp[appName].size;
      return acc;
    }, {});  
    return result; // מחזירים את מספר המשתמשים הפעילים לכל אפליקציה
  }
  