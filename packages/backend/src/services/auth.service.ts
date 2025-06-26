//service

import { supabase } from './database.service';
import { columnMappings, mapKeys } from './column.mapper';
import { User } from '@eventix/shared';
import nodemailer from 'nodemailer';
import jwt from 'jsonwebtoken';
require('dotenv').config();
const tableName = 'users';
const { toCamel } = columnMappings.users;
import { Response } from 'express';
const ACCESS_TOKEN_EXPIRES_IN = '15m'; // 15 minutes
const REFRESH_TOKEN_EXPIRES_IN = '7d'; // 7 days


export async function getUserByEmail(email: string) {
  const { data, error } = await supabase
    .from(tableName)
    .select('*')
    .ilike('email', email) // השוואת המיילים ללא התחשבות באותיות גדולות/קטנות
    .single();
  console.log(`:blue_circle: Fetching user by email: ${email}`);

  if (error) {
    console.error(':red_circle: Failed to fetch user from Supabase:', error);
    if (error.code === 'PGRST116') return null;
    throw new Error(error.message);
  }

  if (!data) return null;

  return mapKeys<User>(data, toCamel);
}

export async function updateUserPasswordHashByEmail(email: string, newHash: string) {
  try {
    const { data, error } = await supabase
      .from('users')
      .update({
        password_hash: newHash,
        updated_at: new Date().toISOString() // עדכון תאריך העדכון
      })
      .eq('email', email)
      .single();

    if (error) {
      console.log('Error updating password hash:', error);
      console.error('Error code:', error.code);
      return false; // החזר false במקרה של שגיאה
    }

    return true; // החזר true אם העדכון הצליח
  } catch (err) {
    console.log('Unexpected error during password update:', err);
    console.error('Error updating password hash:', err);
    return false; // החזר false במקרה של שגיאה בלתי צפויה
  }
}
// export async function getUserByToken(token: string): Promise<User | null> {
//   try {
//     const decoded = jwt.verify(token, process.env.JWT_SECRET) as { userId: string };
//     return await getUserById(decoded.userId);
//   } catch (error) {
//     console.error('Error getting user by token:', error);
//     return null;
//   }
// }

//   export async function getUserById(id: string) {
//   const { data, error } = await supabase
//     .from(tableName)
//     .select('*')
//     .eq('id', id)
//     .single();

//   if (error) {
//     if (error.code === 'PGRST116') return null;
//     throw new Error(error.message);
//   }

//   if (!data) return null;

//   return mapKeys<User>(data, toCamel);
// }

export function isStrongPassword(password: string): boolean {
  return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/.test(password);
}

export async function sendPasswordChangeEmail(email: string) {
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    },
  });

  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: email,
    subject: 'Password Changed',
    text: 'Your password was successfully changed. If you did not perform this action, please contact support immediately.'
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log(`Password change confirmation sent to ${email}`);
    console.log('Email sent:', info.response);
  } catch (err) {
    console.error('Failed to send email:', err);
  }
}


//Function of Ayla Levi and Abigail
export function setAuthCookies(res: Response, user: { id: string, email: string }) {
  const accessToken = jwt.sign(
    { userId: user.id, email: user.email },
    process.env.JWT_SECRET!,
    { expiresIn: ACCESS_TOKEN_EXPIRES_IN }
  );
  const refreshToken = jwt.sign(
    { userId: user.id },
    process.env.JWT_SECRET!,
    { expiresIn: REFRESH_TOKEN_EXPIRES_IN }
  );
  res.cookie('accessToken', accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 15 * 60 * 1000,
  });
  res.cookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });
  //Saving last activity time:
  res.cookie('lastActivity', Date.now().toString(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
  });
  return accessToken
}
//Function of Ayla Levi and Abigail
export async function getAuthenticatedUserInfo(id: string):
  Promise<Pick<User, 'id' | 'name' | 'email'> | null> {
  const user = await getUserById(id);
  if (!user) return null;
  const { id: userId, name, email } = user;
  return { id: userId, name, email };
}
//Function of Ayla Levi and Abigail
export async function getUserById(id: string): Promise<User | null> {
  try {
    const { data, error } = await supabase
      .from(tableName)
      .select('*')
      .eq('id', id)
      .single();
    if (error) {
      if (error.code === 'PGRST116') {
        console.warn(`[getUserById] :warning: No user found with ID: ${id}`);
        return null;
      }
      console.error(`[getUserById] :x: DB error:`, error);
      throw new Error('Failed to fetch user by ID');
    }
    return data ? mapKeys<User>(data, toCamel) : null;
  } catch (error: any) {
    console.error('[getUserById] :x: Unexpected error:', error.message || error);
    throw error;
  }
}