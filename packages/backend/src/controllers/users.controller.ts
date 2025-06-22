
import { Request, Response } from 'express';
import { getAllUsers, getUserById } from '../services/users.service';
import { UsersResponse,UserResponse } from '../../../shared/src/types';
export const usersController = {
  getAllUsers: async (req: Request, res: Response) => {
    try {
      const users = await getAllUsers();
      const response: UsersResponse = { success: true, data: users };
      res.json(response);
    } catch (error: any) {
      res.json({ success: false, error: error.message, data: [] } as UsersResponse);
    }
  },
  getUserById: async (req: Request, res: Response) => {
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
};