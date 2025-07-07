// <<<<<<< HEAD
// //service

// import { supabase } from './database.service';
// import { columnMappings, mapKeys } from './column.mapper';
// import { User } from '@eventix/shared';
// import nodemailer from 'nodemailer';
// import jwt from 'jsonwebtoken';
// require('dotenv').config();
// const tableName = 'users';
// const { toCamel } = columnMappings.users;
// import { Response } from 'express';
// const ACCESS_TOKEN_EXPIRES_IN = '15m'; // 15 minutes
// const REFRESH_TOKEN_EXPIRES_IN = '7d'; // 7 days


// export async function getUserByEmail(email: string) {
//   const { data, error } = await supabase
//     .from(tableName)
//     .select('*')
//     .ilike('email', email) // השוואת המיילים ללא התחשבות באותיות גדולות/קטנות
//     .single();
//   console.log(`:blue_circle: Fetching user by email: ${email}`);

//   if (error) {
//     console.error(':red_circle: Failed to fetch user from Supabase:', error);
//     if (error.code === 'PGRST116') return null;
//     throw new Error(error.message);
//   }

//   if (!data) return null;

//   return mapKeys<User>(data, toCamel);
// }

// export async function updateUserPasswordHashByEmail(email: string, newHash: string) {
//   try {
//     const { data, error } = await supabase
//       .from('users')
//       .update({
//         password_hash: newHash,
//         updated_at: new Date().toISOString() // עדכון תאריך העדכון
//       })
//       .eq('email', email)
//       .single();

//     if (error) {
//       console.log('Error updating password hash:', error);
//       console.error('Error code:', error.code);
//       return false; // החזר false במקרה של שגיאה
//     }

//     return true; // החזר true אם העדכון הצליח
//   } catch (err) {
//     console.log('Unexpected error during password update:', err);
//     console.error('Error updating password hash:', err);
//     return false; // החזר false במקרה של שגיאה בלתי צפויה
//   }
// }
// // export async function getUserByToken(token: string): Promise<User | null> {
// //   try {
// //     const decoded = jwt.verify(token, process.env.JWT_SECRET) as { userId: string };
// //     return await getUserById(decoded.userId);
// //   } catch (error) {
// //     console.error('Error getting user by token:', error);
// //     return null;
// //   }
// // }

// //   export async function getUserById(id: string) {
// //   const { data, error } = await supabase
// //     .from(tableName)
// //     .select('*')
// //     .eq('id', id)
// //     .single();

// //   if (error) {
// //     if (error.code === 'PGRST116') return null;
// //     throw new Error(error.message);
// //   }

// //   if (!data) return null;

// //   return mapKeys<User>(data, toCamel);
// // }

// export function isStrongPassword(password: string): boolean {
//   return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{8,}$/.test(password);
// }

// export async function sendPasswordChangeEmail(email: string) {
//   const transporter = nodemailer.createTransport({
//     service: 'gmail',
//     auth: {
//       user: process.env.EMAIL_USER,
//       pass: process.env.EMAIL_PASS,
//     },
//   });

//   const mailOptions = {
//     from: process.env.EMAIL_USER,
//     to: email,
//     subject: 'Password Changed',
//     text: 'Your password was successfully changed. If you did not perform this action, please contact support immediately.'
//   };

//   try {
//     const info = await transporter.sendMail(mailOptions);
//     console.log(`Password change confirmation sent to ${email}`);
//     console.log('Email sent:', info.response);
//   } catch (err) {
//     console.error('Failed to send email:', err);
//   }
// }


// //Function of Ayla Levi and Abigail
// export function setAuthCookies(res: Response, user: { id: string, email: string }) {
//   const accessToken = jwt.sign(
//     { userId: user.id, email: user.email },
//     process.env.JWT_SECRET!,
//     { expiresIn: ACCESS_TOKEN_EXPIRES_IN }
//   );
//   const refreshToken = jwt.sign(
//     { userId: user.id },
//     process.env.JWT_SECRET!,
//     { expiresIn: REFRESH_TOKEN_EXPIRES_IN }
//   );
//   res.cookie('accessToken', accessToken, {
//     httpOnly: true,
//     secure: process.env.NODE_ENV === 'production',
//     sameSite: 'lax',
//     maxAge: 15 * 60 * 1000,
//   });
//   res.cookie('refreshToken', refreshToken, {
//     httpOnly: true,
//     secure: process.env.NODE_ENV === 'production',
//     sameSite: 'lax',
//     maxAge: 7 * 24 * 60 * 60 * 1000,
//   });
//   //Saving last activity time:
//   res.cookie('lastActivity', Date.now().toString(), {
//     httpOnly: true,
//     secure: process.env.NODE_ENV === 'production',
//     sameSite: 'lax',
//   });
//   return accessToken
// }
// //Function of Ayla Levi and Abigail
// export async function getAuthenticatedUserInfo(id: string):
//   Promise<Pick<User, 'id' | 'name' | 'email'> | null> {
//   const user = await getUserById(id);
//   if (!user) return null;
//   const { id: userId, name, email } = user;
//   return { id: userId, name, email };
// }
// //Function of Ayla Levi and Abigail
// export async function getUserById(id: string): Promise<User | null> {
//   try {
//     const { data, error } = await supabase
//       .from(tableName)
//       .select('*')
//       .eq('id', id)
//       .single();
//     if (error) {
//       if (error.code === 'PGRST116') {
//         console.warn(`[getUserById] :warning: No user found with ID: ${id}`);
//         return null;
//       }
//       console.error(`[getUserById] :x: DB error:`, error);
//       throw new Error('Failed to fetch user by ID');
//     }
//     return data ? mapKeys<User>(data, toCamel) : null;
//   } catch (error: any) {
//     console.error('[getUserById] :x: Unexpected error:', error.message || error);
//     throw error;
//   }
// }

import { OAuth2Client } from 'google-auth-library';
import { createUser, findUserByGoogleId, getUserByEmail, setAuthCookies } from '../services/users.service';
import { saveUserDietaryRestrictions } from './dietaryRestriction.service';
import { UserRole } from '@eventix/shared';
import bcrypt from 'bcryptjs';
import { Response } from 'express';

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

class AuthService {

  async registerGoogleUser(token: string, res: Response, profile_image?: string) {
    const ticket = await client.verifyIdToken({
      idToken: token,
      audience: process.env.GOOGLE_CLIENT_ID,
    });

    const payload = ticket.getPayload();

    if (!payload || !payload.sub || !payload.email || !payload.name) {
      throw new Error('Invalid Google token');
    }

    const existingUser = await findUserByGoogleId(payload.sub);

    if (existingUser) {
      const jwtPayload = { id: existingUser.id, email: existingUser.email };
      setAuthCookies(res, jwtPayload);
      console.log("userData from API:", payload);
      return { isNewUser: false, user: existingUser };
    }

    const existingEmailUser = await getUserByEmail(payload.email);
    if (existingEmailUser) {
      throw new Error('Email is already registered with another account');
    }

    const newUser = await createUser({
      name: payload.name,
      email: payload.email,
      googleId: payload.sub,
      language: 'he',
      createdAt: new Date(),
      updatedAt: new Date(),
      role: 'user' as const, // Default role, can be changed later
      //אני פתחתי את הסילוש של השדה הזה
      // dietaryRestrictions: [],
      profile_image: payload.picture ?? undefined, // ✅ הוספת שמירת תמונת פרופיל מגוגל אם קיימת
    });

    const jwtPayload = { id: newUser.id, email: newUser.email };
    setAuthCookies(res, jwtPayload);

    console.log("userData from API:", payload);
    return { isNewUser: true, user: newUser };
  }

  /**
   * Registers a new user with email, password, language, and dietary restrictions.
   * Checks if the user already exists, hashes the password, saves the user, and links dietary restrictions if provided.
   * Sets authentication cookies and returns the access token.
   */
  async registerUser(
    payload: {
      username: string;
      email: string;
      password: string;
      language?: 'he' | 'en';
      dietaryRestrictions?: string[];
      profileImage?: string; // ✅ תמונה (Base64)
    },
    res: Response
  ) {
    // Check if user with email already exists
    const existingUser = await getUserByEmail(payload.email);
    if (existingUser) {
      throw new Error('User already exists');
    }

    // Hash the user's password before saving
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(payload.password, saltRounds);

    // Prepare user object to store in database
    const userToSave = {
      name: payload.username,
      email: payload.email,
      password_hash: hashedPassword,
      language: payload.language ?? 'he',
      createdAt: new Date(),
      updatedAt: new Date(),
      role: 'user' as const,

      //אני פתחתי את הסילוש של השדה הזה
      // dietaryRestrictions: [], // ✅ הוספת שדה חובה

      // Default role, can be changed later // Initialize empty array for dietary restrictions
      profile_image: payload.profileImage ?? undefined, // ✅ שמירת תמונת פרופיל
    };

    // Save the user to the database
    const createdUser = await createUser(userToSave);

    // ✅ Save dietary restrictions, if provided
    if (payload.dietaryRestrictions && payload.dietaryRestrictions.length > 0) {
      await saveUserDietaryRestrictions(createdUser.id, payload.dietaryRestrictions);
    }

    // Set auth cookies and return access token
    setAuthCookies(res, {
      id: createdUser.id,
      email: createdUser.email,
    });
    return { success: true };
  }

}

export default new AuthService();

