import authService from '../services/auth.service';
import { Request, Response } from 'express';
import { getUserByEmail, getAuthenticatedUserInfo, getUserById } from '../services/users.service';
import { sendMail } from '../services/email.Service';

function setAuthCookies(res: Response, payload: { id: string, email: string }) {
 
  res.cookie('auth', JSON.stringify(payload), { httpOnly: true });
}

export const AuthController = {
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
      const isMatch = await require('bcryptjs').compare(password, user.passwordHash);
      if (!isMatch) {
        return res.status(401).json({ success: false, error: 'Invalid password' });
      }
      // יצירת עוגיות התחברות
      setAuthCookies(res, { id: user.id, email: user.email });
      return res.json({ success: true });
    } catch (error: any) {
      return res.status(500).json({ success: false, error: error.message || 'Server error' });
    }
  },

  /* ---------- Google OAuth ---------- */
  googleRegister: async (req: Request, res: Response) => {
    try {
      const { token } = req.body;
      if (!token) return res.status(400).json({ message: 'Missing Google token' });
      const result = await authService.registerGoogleUser(token, res);
      return res.status(200).json(result);
    } catch (error: any) {
      res.status(500).json({ message: error.message || 'Something went wrong' });
    }
  },

  /* ---------- Forgot Password ---------- */
  forgotPassword: async (req: Request, res: Response) => {
    console.log("Forgot password ");
    try {
      const { email } = req.body;
      if (!email) return res.status(400).json({ message: 'Email is required' });

      const user = await getUserByEmail(email);
      if (!user) return res.json({ success: true });

      const token = Math.random().toString(36).substring(2, 15);
      await savePasswordResetToken(user.id, token);

      const resetLink = `https://your-domain.com/reset-password?token=${token}`;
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

  /* ---------- Classic register ---------- */
  register: async (req: Request, res: Response) => {
    try {
      const { username, email, password, language, dietaryRestrictions } = req.body;
      if (!username || !email || !password) {
        return res.status(400).json({ message: 'Missing required fields' });
      }
      const result = await authService.registerUser(
        { username, email, password, language, dietaryRestrictions },
        res
      );
      return res.status(201).json(result);
    } catch (error: any) {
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
      return res.status(500).json({ message: error.message || 'Something went wrong' });
    }
  },

  /* ---------- GET /auth/user ---------- */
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

function savePasswordResetToken(id: string, token: string) {
  throw new Error('Function not implemented.');
}
