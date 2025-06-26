import { supabase } from './database.service';
import { columnMappings, mapKeys } from './column.mapper';
import { User } from '@eventix/shared';

const tableName = 'users';
const { toCamel } = columnMappings.users;
export async function getUserByEmail(email: string)
{
  const { data, error } = await supabase
    .from(tableName)
    .select('*')
    .eq('email', email)
    .single();
    // console.log("🔍 Found user:", data);

  if (error) {
    if (error.code === 'PGRST116') return null;
    throw new Error(error.message);
  }
  if (!data) return null;
  return mapKeys<User>(data, toCamel);
}
