<<<<<<< HEAD
import { supabase } from './database.service';

export const linkGoogleAccount = async (
  userId: string,
  googleId: string,
  email: string
) => {
  // בדיקה אם גוגל ID כבר משויך למשתמש אחר
  const { data: existingUsers, error: findError } = await supabase
    .from('users')
    .select('id')
    .eq('google_id', googleId);

  if (findError) {
    throw new Error('Failed to query users table');
  }

  const existingUser = existingUsers?.[0];

  if (existingUser && existingUser.id !== userId) {
    throw new Error('This Google account is already linked to another user');
  }

  // עדכון המשתמש הקיים עם ה-google_id
  const { error: updateError } = await supabase
    .from('users')
    .update({ google_id: googleId })
    .eq('id', userId);

  if (updateError) {
    throw new Error('Failed to update user with Google ID');
  }
};
=======
import { columnMappings, mapKeys } from './column.mapper';
import { supabase } from './database.service';
import { User, DietaryRestriction } from '@eventix/shared';

const tableName = 'users';
const joinTable = 'user_dietary_restriction';
const dietaryTable = 'dietary_restriction';

const userToCamel = columnMappings.users.toCamel;
const userDietaryToCamel = columnMappings.userDietaryRestriction.toCamel;

export async function getUserById(id: string): Promise<User | null> {
  // שליפת המשתמש
  const { data, error } = await supabase
    .from(tableName)
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    console.error('❌ Error fetching user:', error.message);
    if (error.code === 'PGRST116') return null;
    throw new Error(error.message);
  }

  if (!data) {
    console.log('⚠️ No user found with id:', id);
    return null;
  }

  console.log('✅ Fetched user:', data);
  const user = mapKeys<User>(data, userToCamel);

  // שליפת ההגבלות של המשתמש מהטבלה המקשרת
  const { data: joinData, error: joinError } = await supabase
    .from(joinTable)
    .select('*')
    .eq('user_id', id);

  if (joinError) {
    console.error('❌ Error fetching user_dietary_restriction:', joinError.message);
    throw new Error(joinError.message);
  }

  console.log('📎 Fetched user_dietary_restriction:', joinData);

  const dietaryIds =
    joinData?.map((row: any) => mapKeys<any>(row, userDietaryToCamel).dietaryRestrictionId) ?? [];
  console.log('📋 Dietary restriction IDs:', dietaryIds);
  
  if (dietaryIds.length === 0) {
    console.log('ℹ️ User has no dietary restrictions');
    return { ...user, dietaryRestrictions: [] };
  }

  // שליפת פרטי ההגבלות עצמם
  const { data: dietaryData, error: restrictionsError } = await supabase
    .from(dietaryTable)
    .select('*')
    .in('id', dietaryIds);

  if (restrictionsError) {
    console.error('❌ Error fetching dietary_restrictions:', restrictionsError.message);
    throw new Error(restrictionsError.message);
  }

  console.log('🥗 Fetched dietary restrictions:', dietaryData);

  return {
    ...user,
    dietaryRestrictions: dietaryData ?? [],
  };
}
>>>>>>> team2
