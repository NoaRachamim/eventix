import { Request, Response } from 'express';
<<<<<<< HEAD
import { OAuth2Client } from 'google-auth-library';
import { JwtPayload } from '../middlewares/authMiddleware';
import { linkGoogleAccount } from '../services/user.service';

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);
export const userController = async (
  req: Request & { user?: JwtPayload },
  res: Response
) => {
  console.log('📥 נכנסה בקשה ל-link-google');
  console.log('🔑 req.body:', req.body); // הדפסת גוף הבקשה
  console.log('🍪 req.cookies:', req.cookies); // עוגיות
  console.log('👤 req.user:', req.user); // מה middleware שם ב־req.user
// export const userController = async (req: Request, res: Response) => {
  const { idToken } = req.body;

  try {
    console.log('📥 נכנסה בקשה ל-link-google');
    console.log('🔑 idToken:', idToken);
    console.log('👤 decoded user:', req.user);

    const ticket = await client.verifyIdToken({
      idToken,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    const payload = ticket.getPayload();

    const googleId = payload?.sub;
    const email = payload?.email;

    if (!googleId || !email) {
      return res.status(400).json({ message: 'Invalid Google token' });
    }

    const userId = req.user?.userId;
    if (!userId) {
      return res.status(401).json({ message: 'User not authenticated' });
    }
    await linkGoogleAccount(userId, googleId, email);

    res.status(200).json({ message: 'Google account linked successfully' });
  }
  catch (error) {
    console.error('Google linking error:', error);
    res.status(500).json({ message: 'Failed to link Google account' });
  }
=======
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
 

>>>>>>> team2
};
