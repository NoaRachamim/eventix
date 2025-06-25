import { User } from '@eventix/shared';
import { columnMappings,mapKeys } from './column.mapper';
import { supabase } from './database.service';

const tableName = 'users';

const { toCamel, toSnake } = columnMappings.users;

export async function getAllUsers(): Promise<User[]> {
  const { data, error } = await supabase
    .from(tableName)
    .select('*')
    .order('created_at', { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  if (!data) return [];

  return data.map(row => mapKeys<User>(row, toCamel));
}

export async function getUserById(id: string): Promise<User | null> {
  const { data, error } = await supabase
    .from(tableName)
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null;
    throw new Error(error.message);
  }

  if (!data) return null;

  return mapKeys<User>(data, toCamel);
}

export async function createEvent(user: Omit<User, 'id'>): Promise<User> {
  const snakeCaseUser = mapKeys(user, toSnake);
  const { data, error } = await supabase
    .from(tableName)
    .insert([snakeCaseUser])
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  if (!data) throw new Error('Failed to create user');

  return mapKeys<User>(data, toCamel);
}