import { supabase } from './database.service';
import { columnMappings, mapKeys } from './column.mapper';
import { User } from '@eventix/shared';

const tableName = 'users';
const { toCamel, toSnake } = columnMappings.users;

export async function findUserByGoogleId(googleId: string): Promise<User | null> {
  const { data, error } = await supabase
    .from(tableName)
    .select('*')
    .eq('google_id', googleId)
    .single();

  if (error?.code === 'PGRST116') return null;
  if (error) throw new Error(error.message);

  return data ? mapKeys<User>(data, toCamel) : null;
}
export async function getUserByEmail(email: string): Promise<User | null> {
  const { data, error } = await supabase
    .from(tableName)
    .select('*')
    .eq('email', email)
    .single();

  if (error?.code === 'PGRST116') return null; 
  if (error) throw new Error(error.message);

  return data ? mapKeys<User>(data, toCamel) : null;
}

export async function createUser(user: Omit<User, 'id'>): Promise<User> {
  const snakeUser = mapKeys(user, toSnake);
  const { data, error } = await supabase
    .from(tableName)
    .insert([snakeUser])
    .select()
    .single();

  if (error) throw new Error(error.message);
  if (!data) throw new Error('Failed to create user');

  return mapKeys<User>(data, toCamel);
}
