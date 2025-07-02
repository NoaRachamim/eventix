import { OAuth2Client } from 'google-auth-library';
import { createUser, findUserByGoogleId, getUserByEmail, setAuthCookies } from '../services/users.service';
import { saveUserDietaryRestrictions } from './dietaryRestriction.service';
import { UserRole } from '@eventix/shared';
import bcrypt from 'bcryptjs';
// import jwt from 'jsonwebtoken';
import { Response } from 'express';
// import { User, UserRole } from '@eventix/shared'; // Importing User type from shared package

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
// const ACCESS_TOKEN_EXPIRES_IN = '15m';
// const REFRESH_TOKEN_EXPIRES_IN = '7d';


class AuthService {

  async registerGoogleUser(token: string, res: Response) {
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
      role:  'user' as const, // Default role, can be changed later
      // dietaryRestrictions: [],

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
      // dietaryRestrictions: [], // ✅ הוספת שדה חובה

      // Default role, can be changed later // Initialize empty array for dietary restrictions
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
