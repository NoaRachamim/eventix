import { Request, Response } from 'express';
import authService from '../services/auth.service';
import { getUserByEmail } from '../services/users.service'; // ודא שהנתיב הזה נכון לפי הפרויקט שלך

class AuthController {
  async googleRegister(req: Request, res: Response) {
    try {
      console.log("🔵 googleRegister called with body:", req.body);
      const { token } = req.body;

      if (!token) return res.status(400).json({ message: 'Missing Google token' });

      const result = await authService.registerGoogleUser(token);

      return res.status(200).json(result);
    } catch (error: any) {
      console.error('Google register error:', error);
      res.status(500).json({ message: error.message || 'Something went wrong' });
    }
  }

  async register(req: Request, res: Response) {
    try {
      const { username, email, password, language } = req.body;
      if (!username || !email || !password) {
        return res.status(400).json({ message: 'Missing required fields' });
      }

      const result = await authService.registerUser({ username, email, password, language });

      return res.status(201).json(result);
    } catch (error: any) {
      console.error('Registration error:', error);
      res.status(500).json({ message: error.message || 'Something went wrong' });
    }
  }

  // 💡 פונקציה לבדוק אם המשתמש קיים לפי אימייל (לשלב בתהליך של התחברות עם גוגל)
  async checkIfUserExists(req: Request, res: Response) {
    try {
      const { email } = req.body;
      if (!email) {
        return res.status(400).json({ message: 'Email is required' });
      }

      const user = await getUserByEmail(email);
      return res.status(200).json({ exists: !!user });
    } catch (error: any) {
      console.error('User existence check error:', error);
      return res.status(500).json({ message: error.message || 'Something went wrong' });
    }
  }
}

export default new AuthController();
