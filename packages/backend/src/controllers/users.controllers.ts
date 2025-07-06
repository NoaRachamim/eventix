import { Request, Response } from 'express';
import {
    getAuthenticatedUserInfo, getUserByEmail, verifyGoogleToken, getUserById, setAuthCookies, updateUserPasswordHashById, isStrongPassword, sendPasswordChangeEmail
} from '../services/users.service';
import { UserRole } from '@eventix/shared';
import bcrypt from 'bcryptjs';
export const usersController = {
    // Authenticated user info (GET /auth/user)
    getAuthenticatedUser: async (req: Request & { user?: { userId: string, name?: string, email?: string, role?: UserRole } }, res: Response) => {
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

    changePassword: async (req: Request & { user?: { userId: string; name?: string; email?: string; role?: UserRole } }, res: Response) => {
        const { oldPassword, newPassword } = req.body;
        const userId = req.user?.userId;
        console.log('Change password request:', req.body);
        try {
            // בדוק אם userId קיים
            if (!userId) {
                console.warn('Change password request without userId', { userId });
                return res.status(401).json({ success: false, error: 'User ID is required' });
            }

            // קבל את המשתמש על פי ה-userId
            const user = await getUserById(userId);
            if (!user || !user.passwordHash) {
                return res.status(401).json({ success: false, error: 'User not found' });
            }
            console.log('Current password:', oldPassword);
            console.log('Stored password hash:', user.passwordHash);

            const isMatch = await bcrypt.compare(oldPassword, user.passwordHash);
            if (!isMatch) {
                return res.status(401).json({ success: false, error: 'Current password is incorrect' });
            }

            if (!isStrongPassword(newPassword)) {
                return res.status(400).json({ success: false, error: 'Password too weak. Must be at least 8 chars, include uppercase, lowercase, number and special char.' });
            }

            const newHash = await bcrypt.hash(newPassword, 10);
            console.log('New password hash:', newHash);
            const updated = await updateUserPasswordHashById(userId, newHash);
            console.log('Password update result:', { updated });
            if (!updated) {
                return res.status(500).json({ success: false, error: 'Failed to update password' });
            }
            //כאן צריך לשלוח מייל למשתמש שהסיסמא שלו שונתה - עדיין לא עובד
            // שליחת מייל אישור
            await sendPasswordChangeEmail(user.email);

            res.json({ success: true });
        } catch (error) {
            console.error('Error during password change:', error);
            res.status(500).json({ success: false, error: 'Server error' });
        }
    }
};