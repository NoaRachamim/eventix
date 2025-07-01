import { UserRole } from '@eventix/shared';
import { JwtPayload } from '@supabase/supabase-js';
import bcrypt from 'bcryptjs';
import { Request, Response } from 'express';
import { OAuth2Client } from 'google-auth-library';
import { getAuthenticatedUserInfo, getUserByEmail, setAuthCookies, unlinkGoogle, verifyGoogleToken } from '../services/users.service';
// import { JwtPayload } from '../middlewares/authMiddleware';
import { linkGoogleAccount } from '../services/users.service';
import { getAllUsers, getUserById } from '../services/users.service';
import { UsersResponse, UserResponse } from '@eventix/shared/src';


const CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
if (!CLIENT_ID) {
   console.error('❌ GOOGLE_CLIENT_ID is not defined in environment variables');
   throw new Error('Missing Google Client ID');
}
const client = new OAuth2Client(CLIENT_ID);

export const usersController = {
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

// export const userController = {
   // Link Google account to an existing authenticated user
   linkGoogleAccount: async (req: Request & { user?: JwtPayload }, res: Response) => {
      console.log('[POST /users/linkGoogle] 🔗 Incoming request to link Google account');
      console.log('🔑 Request body:', req.body);
      console.log('👤 Authenticated user:', req.user);

      const { idToken } = req.body;
      if (!idToken) {
         console.warn('[POST /users/linkGoogle] ⚠️ Missing idToken in request');
         return res.status(400).json({ success: false, message: 'Missing idToken in request body' });
      }

      try {
         // Verify the ID token with Google
         const ticket = await client.verifyIdToken({
            idToken,
            audience: CLIENT_ID,
         });

         const payload = ticket.getPayload();
         if (!payload) {
            console.warn('[POST /users/linkGoogle] ⚠️ Invalid ID token payload');
            return res.status(400).json({ success: false, message: 'Invalid ID token' });
         }

         const googleId = payload.sub;
         const email = payload.email;
         const emailVerified = payload.email_verified;

         if (!googleId || !email || !emailVerified) {
            console.warn('[POST /users/linkGoogle] ⚠️ Missing or unverified email in payload');
            return res.status(400).json({ success: false, message: 'Invalid or unverified email from Google' });
         }

         const userId = req.user?.userId;
         if (!userId) {
            console.warn('[POST /users/linkGoogle] ⚠️ User not authenticated');
            return res.status(401).json({ success: false, message: 'User not authenticated' });
         }

         // Link the account in the DB
        //  await linkGoogleAccount(userId, idToken);
        await linkGoogleAccount(userId, idToken);
        console.log('[POST /users/linkGoogle] ✅ Google account linked successfully');
        //  return res.status(200).json({ success: true, message: 'Google account linked successfully' });
        return res.status(200).json({
            success: true,
            message: 'Google account linked successfully',
            googleId,
            email,
          });
    } catch (error: any) {
         console.error('[POST /users/linkGoogle] ❌ Error linking Google account:', error.message || error);
         return res.status(500).json({ success: false, message: 'Failed to link Google account' });
      }
   },

   unlinkGoogle: async (req: Request, res: Response) => {
        const { user } = req as Request & { user: { userId: string } };
        const userId = user.userId; // נניח ש־requireAuth שם את ה־user ב־req.user
    
        try {
        await unlinkGoogle(userId);
        res.status(200).json({ message: 'Google account unlinked successfully' });
        }
        catch (error) {
        console.error('Failed to unlink Google account:', error);
        res.status(500).json({ error: 'Failed to unlink Google account' });
        }
    },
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
}


