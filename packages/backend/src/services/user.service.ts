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