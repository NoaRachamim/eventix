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
    console.error(':x: Error fetching user:', error.message);
    if (error.code === 'PGRST116') return null;
    throw new Error(error.message);
  }
  if (!data) {
    console.log(':warning: No user found with id:', id);
    return null;
  }
  console.log(':white_check_mark: Fetched user:', data);
  const user = mapKeys<User>(data, userToCamel);
  // שליפת ההגבלות של המשתמש מהטבלה המקשרת
  const { data: joinData, error: joinError } = await supabase
    .from(joinTable)
    .select('*')
    .eq('user_id', id);
  if (joinError) {
    console.error(':x: Error fetching user_dietary_restriction:', joinError.message);
    throw new Error(joinError.message);
  }
  console.log(':paperclip: Fetched user_dietary_restriction:', joinData);
  const dietaryIds =
    joinData?.map((row: any) => mapKeys<any>(row, userDietaryToCamel).dietaryRestrictionId) ?? [];
  console.log(':clipboard: Dietary restriction IDs:', dietaryIds);
  if (dietaryIds.length === 0) {
    console.log(':information_source: User has no dietary restrictions');
    return { ...user, dietaryRestrictions: [] };
  }
  // שליפת פרטי ההגבלות עצמם
  const { data: dietaryData, error: restrictionsError } = await supabase
    .from(dietaryTable)
    .select('*')
    .in('id', dietaryIds);
  if (restrictionsError) {
    console.error(':x: Error fetching dietary_restrictions:', restrictionsError.message);
    throw new Error(restrictionsError.message);
  }
  console.log(':green_salad: Fetched dietary restrictions:', dietaryData);
  return {
    ...user,
    dietaryRestrictions: dietaryData ?? [],
  };
}






