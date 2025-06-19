import { supabase } from './database.service';
import { OAuth2Client } from 'google-auth-library';

const client = new OAuth2Client(process.env.REACT_APP_GOOGLE_CLIENT_ID);

export const userService = {
  linkGoogleAccount: async (userId: string, idToken: string) => {
    const ticket = await client.verifyIdToken({
      idToken,
      audience: process.env.REACT_APP_GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();
    if (!payload) throw new Error('Invalid ID token');

    const { sub: googleId, email, email_verified } = payload;

    if (!email_verified) throw new Error('Email not verified by Google');

    // בדיקה אם החשבון כבר מקושר למשתמש אחר
    const { data: existingUser, error: findError } = await supabase
      .from('users')
      .select('*')
      .eq('google_id', googleId)
      .single();

    if (existingUser && existingUser.id !== userId) {
      throw new Error('This Google account is already linked to another user');
    }

    // עדכון המשתמש הנוכחי
    const { error: updateError } = await supabase
      .from('users')
      .update({
        google_id: googleId,
      })
      .eq('id', userId);

    if (updateError) {
      throw new Error('Failed to link Google account: ' + updateError.message);
    }

    return { googleId, email };
  },
};
