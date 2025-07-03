import { supabase } from './database.service';
import{DietaryRestriction} from '@eventix/shared';
const tableName = 'dietary_restriction';

/**
 * Fetches all dietary restriction names from the database.
 * Used to provide options for user registration.
 */
export async function getAllDietaryRestrictions(): Promise<string[]> {
  const { data, error } = await supabase
    .from(tableName)
    .select('name');
  if (error) {
    throw new Error(error.message);
  }
  if (!data) return [];
  return data.map((item: any) => item.name);
}

/**
 * Links a new user to each selected dietary restriction.
 * Used during user registration to associate restrictions with the user.
 */
export async function saveUserDietaryRestrictions(
  userId: string,
  dietaryNames: string[]
) {
  for (const name of dietaryNames) {
    const { data: restriction, error: findError } = await supabase
      .from('dietary_restriction')
      .select('id')
      .eq('name', name)
      .single();

    if (findError) {
      console.error('Error finding restriction:', findError.message);
      continue;
    }

    if (!restriction?.id) {
      console.error('Restriction not found for name:', name);
      continue;
    }

    const { error: insertError } = await supabase.from('user_dietary_restriction').insert({
      user_id: userId,
      dietary_restrictionId: restriction.id,
    });

    if (insertError) {
      console.error('Error inserting user_dietary_restriction:', insertError.message);
    } else {
      console.log('Inserted dietary restriction', name, 'for user', userId);
    }
  }
}

