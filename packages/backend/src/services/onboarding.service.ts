import { supabase } from './database.service';
//import { v4 as uuidv4 } from 'uuid';
import { LocationType, OnboardingInput } from '@eventix/shared';

export const createAccountAndLinkToUser = async (
  userId: string,
  accountName: string,
  email: string
): Promise<{ accountId: string }> => {
  // שלב 1: בדיקת המשתמש
  const { data: user, error: userError } = await supabase
    .from('users')
    .select('account_id, email')
    .eq('id', userId)
    .single();
  if (userError || !user) throw new Error('Failed to fetch user');
  if (user.account_id) {
    return { accountId: user.account_id };
  }
  // ודא שהאימייל תואם (אם אתה רוצה לבדוק גם אימייל)
  if (user.email !== email) {
    throw new Error('Email does not match user');
  }
  // שלב 2: יצירת חשבון חדש
  const { data: account, error: accountError } = await supabase
    .from('accounts')
    .insert([{ name: accountName }])
    .select()
    .single();
  if (accountError || !account) {
    throw new Error('Failed to create account');
  }
  // שלב 3: עדכון המשתמש עם account_id
  const { error: updateError } = await supabase
    .from('users')
    .update({ account_id: account.id })
    .eq('id', userId);
  if (updateError) {
    throw new Error('Failed to update user with account_id');
  }
  return { accountId: account.id };
};
// :white_check_mark: פונקציה להוספת מיקום לחשבון
export const addLocationForAccount = async (
  accountId: string,
  name: string,
  address: string,
  locationType: 'home' | 'parents' | 'inlaws' | 'friends' | 'other'
): Promise<{ locationId: string }> => {
  const { data: location, error } = await supabase
    .from('locations')
    .insert([{ account_id: accountId, name, address, location_type: locationType }])
    .select()
    .single();
if (!accountId) {
  console.error('accountId is missing!');
  throw new Error('Cannot insert location without valid accountId');
}
  if (error) {
  console.error('Failed to insert location:1', JSON.stringify(error, null, 2));
  throw new Error('Failed to insert location2');
}
  if (error || !location) {
    throw new Error('Failed to insert location3');
  }
  return { locationId: location.id };
};