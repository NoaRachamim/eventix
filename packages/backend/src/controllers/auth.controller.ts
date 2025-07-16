// ייבוא שירותים ומודולים נדרשים
import authService from '../services/auth.service';
import { Request, Response } from 'express';
import { getUserByEmail, getAuthenticatedUserInfo, getUserById } from '../services/users.service';
import { sendMail } from '../services/email.Service';
import { generatePasswordResetToken } from '../services/users.service';

// פונקציה פנימית ליצירת עוגיית התחברות מאובטחת
function setAuthCookies(res: Response, payload: { id: string, email: string }) {
  res.cookie('auth', JSON.stringify(payload), { httpOnly: true });
}

// אובייקט הבקר הראשי של האותנטיקציה
export const AuthController = {
  // התחברות רגילה
  login: async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;
      if (!email || !password) {
        return res.status(400).json({ success: false, error: 'Email and password are required' });
      }
      const user = await getUserByEmail(email);
      if (!user || !user.passwordHash) {
        return res.status(401).json({ success: false, error: 'User not found' });
      }
      // בדיקת סיסמה עם bcrypt
      const isMatch = await require('bcryptjs').compare(password, user.passwordHash);
      if (!isMatch) {
        return res.status(401).json({ success: false, error: 'Invalid password' });
      }
      // יצירת עוגיית התחברות
      setAuthCookies(res, { id: user.id, email: user.email });
      return res.json({ success: true });
    } catch (error: any) {
      return res.status(500).json({ success: false, error: error.message || 'Server error' });
    }
  },

  // הרשמה/התחברות עם Google OAuth
  googleRegister: async (req: Request, res: Response) => {
    try {
      console.log('🔵 googleRegister called with body:', req.body);
      const { token , profile_image} = req.body;
      if (!token) return res.status(400).json({ message: 'Missing Google token' });

      const result = await authService.registerGoogleUser(token, res, profile_image);
      return res.status(200).json(result);
    } catch (error: any) {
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
 forgotPassword: async (req: Request, res: Response) => {
    try {
      const { email } = req.body;
      if (!email) return res.status(400).json({ message: 'Email is required' });

      const user = await getUserByEmail(email);
      // לא לחשוף אם המשתמש קיים או לא
      if (!user) return res.json({ success: true });

      // יצירת טוקן JWT עם תוקף קצר
      const token = generatePasswordResetToken(email);

      // יצירת קישור אמיתי לאיפוס סיסמה (להחליף לכתובת שלך)
      const resetLink = `https://your-domain.com/reset-password?token=${token}`;

      // שליחת המייל בפועל
      await sendMail(
        email,
        "איפוס סיסמה - Eventix",
        `שלום ${user.name},\n\nלחץ על הקישור הבא כדי לאפס את הסיסמה שלך:\n${resetLink}\n\nאם לא ביקשת איפוס, התעלם מהמייל.`
      );

      return res.json({ success: true });
    } catch (error: any) {
      return res.status(500).json({ message: error.message || 'משהו השתבש' });
    }
  },

  // הרשמה רגילה
  // register: async (req: Request, res: Response) => {
  //   try {
  //     const { username, email, password, language, dietaryRestrictions } = req.body;
  //     if (!username || !email || !password) {
  //       return res.status(400).json({ message: 'Missing required fields' });
  //     }
  //     const result = await authService.registerUser(
  //       { username, email, password, language, dietaryRestrictions },
  //       res
  //     );
  //     return res.status(201).json(result);
  //   } catch (error: any) {
  //     res.status(500).json({ message: error.message || 'Something went wrong' });
  //   }
  // },

  // בדיקת קיום משתמש לפי אימייל
  checkIfUserExists: async (req: Request, res: Response) => {
    try {
      const { email } = req.body;
      if (!email) return res.status(400).json({ message: 'Email is required' });
      const user = await getUserByEmail(email);
      return res.status(200).json({ exists: !!user });
    } catch (error: any) {
      return res.status(500).json({ message: error.message || 'Something went wrong' });
    }
  },

  // שליפת משתמש מחובר לפי עוגיה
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
      return res.status(500).json({ success: false, message: 'Internal server error' });
    }
  }
};

