import { Request, Response } from 'express';
import authService from '../services/auth.service';
import { getAuthenticatedUserInfo } from '../services/users.service'; // פונקציה לקבלת מידע על המשתמש המחובר
import { getUserByEmail, getUserById } from '../services/users.service';

export const AuthController = {
  /* ---------- Google OAuth ---------- */
  googleRegister: async (req: Request, res: Response) => {
    try {
      console.log('🔵 googleRegister called with body:', req.body);
      const { token , profile_image} = req.body;
      if (!token) return res.status(400).json({ message: 'Missing Google token' });

      const result = await authService.registerGoogleUser(token, res, profile_image);
      return res.status(200).json(result);
    } catch (error: any) {
      console.error('Google register error:', error);
      res.status(500).json({ message: error.message || 'Something went wrong' });
    }
  },

  /* ---------- Classic register ---------- */
  /**
   * Handles user registration (classic signup)
   * Receives username, email, password, language, and dietary restrictions from the request body.
   * Validates required fields, calls the authService to register the user, and returns the result.
   * On error, returns a 500 status with the error message.
   */
  register: async (req: Request, res: Response) => {
    try {
      const {
        username,
        email,
        password,
        language,
        dietaryRestrictions, // ✅ NEW: Optional array of selected dietary restriction names
        profileImage,        // ✅ NEW: תמונת פרופיל base64 מהטופס
      } = req.body;

      // Ensure required fields are present
      if (!username || !email || !password) {
        return res.status(400).json({ message: 'Missing required fields' });
      }

      const result = await authService.registerUser(
        { username, email, password, language, dietaryRestrictions, profileImage }, // ✅ כולל תמונה
        res
      );

      return res.status(201).json(result);
    } catch (error: any) {
      console.error('Registration error:', error);
      res.status(500).json({ message: error.message || 'Something went wrong' });
    }
  },

  /* ---------- Check if user exists by email ---------- */
  checkIfUserExists: async (req: Request, res: Response) => {
    try {
      const { email } = req.body;
      if (!email) return res.status(400).json({ message: 'Email is required' });

      const user = await getUserByEmail(email);
      return res.status(200).json({ exists: !!user });
    } catch (error: any) {
      console.error('User existence check error:', error);
      return res.status(500).json({ message: error.message || 'Something went wrong' });
    }
  },

  /* ---------- 🆕  GET /auth/user ---------- */
  getAuthenticatedUser: async (req: Request & { user?: { userId: string, email?: string } }, res: Response) => {
    if (!req.user?.userId) {
      return res.status(401).json({ success: false, message: 'Unauthorized' });
    }
    try {
      const user = await getAuthenticatedUserInfo(req.user.userId);
      if (!user) {
        return res.status(404).json({ success: false, message: 'User not found' });
      }
      return res.status(200).json({ success: true, user });
    } catch (error: any) {
      console.error('[GET /auth/user] :x: Error fetching authenticated user:', error.message || error);
      return res.status(500).json({ success: false, message: 'Internal server error' });
    }
  }
};
