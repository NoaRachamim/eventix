import { Request, Response } from 'express';
import { userService } from '../services/user.service';

declare module 'express' {
    export interface Request {
      user?: {
        id: string;
        email?: string;
        // תוסיפי פה עוד שדות אם את צריכה
      };
    }
}
export const usersController = {
  linkGoogleAccount: async (req: Request, res: Response) => {
    try {
      const idToken = req.body.idToken;
      const userId = req.user?.id; // תלוי איך את שומרת את המשתמש מה־JWT
      if (!userId) {
        return res.status(401).json({ message: 'Unauthorized' });
      }
      const result = await userService.linkGoogleAccount(userId, idToken);

      res.json({ success: true, message: 'Google account linked successfully', data: result });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  },
};
