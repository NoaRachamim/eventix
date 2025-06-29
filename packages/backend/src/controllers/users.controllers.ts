// import { Request, Response } from 'express';import { supabase } from '../services/database.service';
 const { validationResult } = require('express-validator');
 
// export const usersController = async (req: Request, res: Response) => {
//     // בדוק אם יש שגיאות אימות
    
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//         return res.status(400).json({ errors: errors.array() });
//     }
    
//     const userId: string = req.params.id;
//     const { name, email, language, dietary_restrictions_ids }: { name: string; email: string; language: string; dietary_restrictions_ids: number[] } = req.body;

//     // קבל את הפרטים של המשתמש מהמאגר
//     const { data, error } = await supabase
//         .from('users')
//         .select('*')
//         .eq('id', userId)
//         .single();
//         console.log("error select:", error);
        

//     if (error) {
//         console.log("Error fetching user:", error);
//         return res.status(404).json({ message: 'User not found in the database' });
//     }

//     // עדכון פרטי המשתמש
//     const updatedUser = { id: userId, name, email, language, updated_at: new Date() };

//     // עדכון הנתונים בטבלה ב-Supabase
//     const { error: updateError } = await supabase
//         .from('users')
//         .update(updatedUser)
//         .eq('id', userId);

//     if (updateError) {
//         console.log("Error updating user:", updateError);
//         return res.status(500).json({ message: 'Error updating user in the database' });
//     }

//     // עדכון טבלת user_dietary_restriction
//     const { data: currentRestrictions, error: fetchError } = await supabase
//         .from('user_dietary_restriction')
//         .select('*')
//         .eq('user_id', userId);

//     if (fetchError) {
//         console.log("Error fetching dietary restrictions:", fetchError);
//         return res.status(500).json({ message: 'Error fetching dietary restrictions' });
//     }

//     // הפוך את ה-IDs הנוכחיים למערך
//     const currentIds: number[] = currentRestrictions.map(restriction => restriction.dietary_restrictionId);
    
//     // חישוב אילו הזנות נוספו ונמחקו
//     const idsToAdd = dietary_restrictions_ids.filter((id: number) => !currentIds.includes(id));
//     const idsToRemove = currentIds.filter((id: number) => !dietary_restrictions_ids.includes(id));

//     // הוספת הגבלות חדשות
//     if (idsToAdd.length > 0) {
//         const insertPromises = idsToAdd.map((id: number) => 
//             supabase
//                 .from('user_dietary_restriction')
//                 .insert([{ user_id: userId, dietary_restrictionId: id }])
//         );

//         await Promise.all(insertPromises);
//     }

//     // מחיקת הגבלות שאינן נדרשות
//     if (idsToRemove.length > 0) {
//         const deletePromises = idsToRemove.map((id: number) => 
//             supabase
//                 .from('user_dietary_restriction')
//                 .delete()
//                 .eq('user_id', userId)
//                 .eq('dietary_restrictionId', id)
//         );

//         await Promise.all(deletePromises);
//     }

//     res.status(200).json({ message: 'User updated successfully', user: updatedUser });
//     console.log(`User with ID ${userId} updated successfully:`, updatedUser);
// };

import { Request, Response } from 'express';
import { getAuthenticatedUserInfo, getUserByEmail, verifyGoogleToken,setAuthCookies } from '../services/users.service';
import { UserRole } from '@eventix/shared';
import bcrypt from 'bcryptjs';
import { supabase } from '../services/database.service';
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
    updateUser:async (req: Request, res: Response) => {
    // בדוק אם יש שגיאות אימות
    
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    
    const userId: string = req.params.id;
    const { name, email, language, dietary_restrictions_ids }: { name: string; email: string; language: string; dietary_restrictions_ids: number[] } = req.body;

    // קבל את הפרטים של המשתמש מהמאגר
    const { data, error } = await 
    supabase.from('users')
        .select('*')
        .eq('id', userId)
        .single();
        console.log("error select:", error);
        

    if (error) {
        console.log("Error fetching user:", error);
        return res.status(404).json({ message: 'User not found in the database' });
    }

    // עדכון פרטי המשתמש
    const updatedUser = { id: userId, name, email, language, updated_at: new Date() };

    // עדכון הנתונים בטבלה ב-Supabase
    const { error: updateError } = await supabase
        .from('users')
        .update(updatedUser)
        .eq('id', userId);

    if (updateError) {
        console.log("Error updating user:", updateError);
        return res.status(500).json({ message: 'Error updating user in the database' });
    }

    // עדכון טבלת user_dietary_restriction
    const { data: currentRestrictions, error: fetchError } = await supabase
        .from('user_dietary_restriction')
        .select('*')
        .eq('user_id', userId);

    if (fetchError) {
        console.log("Error fetching dietary restrictions:", fetchError);
        return res.status(500).json({ message: 'Error fetching dietary restrictions' });
    }

    // הפוך את ה-IDs הנוכחיים למערך
    const currentIds: number[] = currentRestrictions.map(restriction => restriction.dietary_restrictionId);
    
    // חישוב אילו הזנות נוספו ונמחקו
    const idsToAdd = dietary_restrictions_ids.filter((id: number) => !currentIds.includes(id));
    const idsToRemove = currentIds.filter((id: number) => !dietary_restrictions_ids.includes(id));

    // הוספת הגבלות חדשות
    if (idsToAdd.length > 0) {
        const insertPromises = idsToAdd.map((id: number) => 
            supabase
                .from('user_dietary_restriction')
                .insert([{ user_id: userId, dietary_restrictionId: id }])
        );

        await Promise.all(insertPromises);
    }

    // מחיקת הגבלות שאינן נדרשות
    if (idsToRemove.length > 0) {
        const deletePromises = idsToRemove.map((id: number) => 
            supabase
                .from('user_dietary_restriction')
                .delete()
                .eq('user_id', userId)
                .eq('dietary_restrictionId', id)
        );

        await Promise.all(deletePromises);
    }

    res.status(200).json({ message: 'User updated successfully', user: updatedUser });
    console.log(`User with ID ${userId} updated successfully:`, updatedUser);
}

}


