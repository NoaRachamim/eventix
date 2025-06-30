import { OAuth2Client } from 'google-auth-library';
import { createUser, findUserByGoogleId, getUserByEmail } from '../services/users.service';
import { saveUserDietaryRestrictions } from './dietaryRestriction.service';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { Response } from 'express';
import { User, UserRole } from '@eventix/shared'; // Importing User type from shared package

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
const ACCESS_TOKEN_EXPIRES_IN = '15m';
const REFRESH_TOKEN_EXPIRES_IN = '7d';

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
      // dietaryRestrictions: [],

    });

    const jwtPayload = { id: newUser.id, email: newUser.email };
    setAuthCookies(res, jwtPayload);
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
    const accessToken = setAuthCookies(res, {
      id: createdUser.id,
      email: createdUser.email,
    });

    return { success: true, accessToken };
  }


}

export default new AuthService();
