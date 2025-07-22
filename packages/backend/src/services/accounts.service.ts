import { supabase } from "./database.service"
import { getAccountIdByUserId } from '../services/users.service';
import { put } from "axios";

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
    },
    getCurrentUserAccountId: async (user_id: string) => {
        const { data, error } = await supabase
            .from('accounts')
            .select('id,name')
            .eq('id', user_id)
            .single();
        if (error) throw new Error(error.message);
        return data ? data.name : null;
    },
    getLocationByLocationId: async (location_id: string) => {
        const { data, error } = await supabase
            .from('locations')
            .select('name,address')
            .eq('id', location_id)
            .single();
        if (error) throw new Error(error.message);
        return data;
    },
    putLocation: async (
        account_a_id: string,
        locationAId: string,
        account_b_id: string,
        locationBId: string
    ): Promise<void> => {
        const { error: insertError } = await supabase
            .from('location_connections')
            .insert([
                {
                    account_a_id: account_a_id,
                    location_a_id: locationAId,
                    account_b_id: account_b_id,
                    location_b_id: locationBId,
                },
            ]);

        if (insertError) {
            console.error("Insert error:", insertError.message);
            throw new Error(`Insert failed: ${insertError.message}`);
        }
    }

}