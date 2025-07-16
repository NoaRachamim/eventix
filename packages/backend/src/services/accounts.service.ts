import { supabase } from "./database.service"

export const accountsService={
getLocationsByAccountId: async (account_id: string)=>{

    const {data :locations,error}= await supabase
    .from('locations')
    .select('name,address,location_type')
    .eq('account_id',account_id);
    if(error) throw new Error(error.message);
    return locations;
}
}