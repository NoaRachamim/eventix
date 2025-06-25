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
// Get basic authenticated user info (id, name, email) by token payload
 // @param id - The ID of the user extracted from the token
 // @returns Basic user info object or null if not found
 //
 export async function getAuthenticatedUserInfo(id: string):
   Promise<Pick<User, 'id' | 'name' | 'email'> | null> {
   const user = await getUserById(id);
   if (!user) return null;
   const { id: userId, name, email } = user;
   return { id: userId, name, email };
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
export async function getUserById(id: string): Promise<User | null> {
  try {
    const { data, error } = await supabase
      .from(tableName)
      .select('*')
      .eq('id', id)
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        console.warn(`[getUserById] ⚠️ No user found with ID: ${id}`);
        return null;
      }
      console.error(`[getUserById] ❌ DB error:`, error);
      throw new Error('Failed to fetch user by ID');
    }

    return data ? mapKeys<User>(data, toCamel) : null;
  } catch (error: any) {
    console.error('[getUserById] ❌ Unexpected error:', error.message || error);
    throw error;
  }
}
