// import { Request, Response } from 'express';
// import {  getUserById } from '../services/user.service';
// import { UserResponse } from '@eventix/shared';
// export const usersController = {
//   getUserById: async (req: Request, res: Response) => {
//     try {
//       const User = await getUserById(req.params.id);
//       if (!User) {
//         return res.status(404).json({ success: false, error: 'User not found' });
//       }
//       const response: UserResponse = { success: true, data: User };
//       res.json(response);
//     } catch (error: any) {
//       res.status(500).json({ success: false, error: error.message });
//     }
//   },
// };