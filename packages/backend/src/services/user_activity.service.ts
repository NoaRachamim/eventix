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