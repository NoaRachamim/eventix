import { Request, Response } from 'express';
import { getUserById } from '../services/user.service';
import { User } from '@eventix/shared'; // את זה כן מותר לך לייבא

interface UserResponse {
  success: boolean;
  data: User;
  error?: string;
}

export const usersController = {
  getUserById: async (req: Request, res: Response) => {
    console.log("Fetching user by ID:", req.params.id);

    try {
      const user = await getUserById(req.params.id);
      if (!user) {
        return res.status(404).json({ success: false, error: 'User not found' });
      }

      const response: UserResponse = { success: true, data: user };
      res.json(response);
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },
  getMe: async (req: Request & { user?: { userId: string } }, res: Response) => {
    try {
      const userId = req.user?.userId;
      if (!userId) {
        return res.status(401).json({ success: false, error: 'Unauthorized' });
      }

      const user = await getUserById(userId);
      if (!user) {
        return res.status(404).json({ success: false, error: 'User not found' });
      }

      const response: UserResponse = { success: true, data: user };
      res.json(response);
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  }

};
