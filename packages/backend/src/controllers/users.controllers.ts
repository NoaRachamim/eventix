import { Request, Response } from 'express';
import { getAuthenticatedUserInfo, getUserByEmail, verifyGoogleToken, setAuthCookies } from '../services/users.service';
import { UserRole } from '@eventix/shared';
import bcrypt from 'bcryptjs';

export const usersController = {
    // ...הפונקציות הקיימות שלך...
    updateUser: async (req: Request, res: Response) => {
        res.status(501).json({ success: false, message: 'Not implemented' });
    },
    linkGoogleAccount: async (req: Request, res: Response) => {
        res.status(501).json({ success: false, message: 'Not implemented' });
    },
    unlinkGoogle: async (req: Request, res: Response) => {
        res.status(501).json({ success: false, message: 'Not implemented' });
    },
    getAllUsers: async (req: Request, res: Response) => {
        res.status(501).json({ success: false, message: 'Not implemented' });
    },
    // ...שאר הפונקציות שלך...

    // Authenticated user info (GET /auth/user)
    getAuthenticatedUser: async (req: Request & { user?: { userId: string,name?:string, email?: string, role?:UserRole } }, res: Response) => {
        if (!req.user?.userId) {
            return res.status(401).json({ success: false, message: 'Unauthorized' });
        }
        try {
            const user = await getAuthenticatedUserInfo(req.user.userId);
            if (!user) {
                return res.status(404).json({ success: false, message: 'User not found' });
            }
            console.log("from getAuthenticatedUser", user.id)
            return res.status(200).json({ success: true, user });
        } catch (error: any) {
            console.error('[GET /auth/user] ❌ Error fetching authenticated user:', error.message || error);
            return res.status(500).json({ success: false, message: 'Internal server error' });
        }
    },
    // Verify Google ID token (POST /users/verifyGoogleToken)
    // Input: ID token sent from the Frontend
    // Output: Sets accessToken and refreshToken as cookies 
    verifyGoogleToken: async (req: Request, res: Response) => {
        const token = req.body.token;

        if (!token) {
            console.warn('[POST/users/verifyGoogleToken] ⚠️ Backend received request without ID Token.');
            return res.status(400).json({ success: false, message: 'ID token missing in request body.' });
        }
        try {
            console.log('[POST /users/verifyGoogleToken] 🔄 Verifying Google token...');
            const isSuccess = await verifyGoogleToken(token, res);
            if (!isSuccess) {
                console.warn('[POST /users/verifyGoogleToken] ⚠️ Verification failed or user not found');
                return res.status(404).json({ success: false, error: 'User not found or verification failed' });
            }

            console.log('[POST /users/verifyGoogleToken] ✅ Google token verified, cookies set');
            return res.status(200).json({ success: true });

        } catch (error: any) {
            console.error('[POST /users/verifyGoogleToken] ❌ Server error during verification:', error.message);
            return res.status(500).json({ success: false, error: 'Failed to verify Google token' });
        }
    },
    // Retrieve user by email (GET /users/:email)
    getUserByEmail: async (req: Request, res: Response) => {
        const email = req.params.email;
        try {
            const user = await getUserByEmail(email);
            if (!user) {
                console.warn(`[GET/users/${email}] ⚠️ User not found`);
                return res.status(404).json({ success: false, error: 'User not found' });
            }
            console.log(`[GET /users/${email}] ✅ User found`);
            return res.status(200).json({ success: true, user });

        } catch (error: any) {
            console.error(`[GET /users/${email}] ❌ Server error:`, error.message);
            res.status(500).json({ success: false, error: 'Internal server error' });
        }
    },
    login: async (req: Request, res: Response) => {
        console.log('Login request:', req.body);
        const { email, password } = req.body;
        try {
            const user = await getUserByEmail(email);
            if (!user || !user.passwordHash) {
                return res.status(401).json({ success: false, error: 'User not found' });
            }
            console.log('User found:', { email: user.email, passwordHash: user.passwordHash });
            const isMatch = await bcrypt.compare(password, user.passwordHash);
            if (!isMatch) {
                console.log('Password mismatch:', { password, passwordHash: user.passwordHash });
                return res.status(401).json({ success: false, error: 'Invalid password' });
            }
            setAuthCookies(res, { id: user.id, email: user.email });
            res.json({ success: true });
        } catch (error) {
            res.status(500).json({ success: false, error: 'Server error' });
        }
    },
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
}



// import { Request, Response } from 'express';
import { getUserById } from '../services/users.services';
import { User } from '@eventix/shared'; // את זה כן מותר לך לייבא
interface UserResponse {
  success: boolean;
  data: User;
  error?: string;
}


//   getUserById: async (req: Request, res: Response) => {
//     console.log("Fetching user by ID:", req.params.id);
//     try {
//       const user = await getUserById(req.params.id);
//       if (!user) {
//         return res.status(404).json({ success: false, error: 'User not found' });
//       }
//       const response: UserResponse = { success: true, data: user };
//       res.json(response);
//     } catch (error: any) {
//       res.status(500).json({ success: false, error: error.message });
//     }
//   },
// };