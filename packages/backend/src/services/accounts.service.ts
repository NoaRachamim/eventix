import { supabase } from "./database.service"
import { getAccountIdByUserId } from '../services/users.service';

export const accountsService = {
    getLocationsByUserId: async (user_id: string) => {
        //שליפת מזהה החשבון ע"י פונקציה מקובץ user.service
        const account_id = await getAccountIdByUserId(user_id);
        if (!account_id) {
            console.warn(`User ${user_id} not found or has no account_id.`);
        }
        const { data: locations, error } = await supabase
            .from('locations')
            .select('id,name,address,location_type')
            .eq('account_id', account_id);
        if (error) throw new Error(error.message);
        return locations;
    }
}