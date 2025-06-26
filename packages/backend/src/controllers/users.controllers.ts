import { Request, Response } from 'express';import { supabase } from '../services/database.service';
const { validationResult } = require('express-validator');
 
export const updateUserController = async (req: Request, res: Response) => {
    // בדוק אם יש שגיאות אימות
    
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
    }
    
    const userId: string = req.params.id;
    const { name, email, language, dietary_restrictions_ids }: { name: string; email: string; language: string; dietary_restrictions_ids: number[] } = req.body;

    // קבל את הפרטים של המשתמש מהמאגר
    const { data, error } = await supabase
        .from('users')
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
};
console.log("i am here in updateUserController after res.status");
