import { supabase } from './database.service';
import { AccountLocation } from '@eventix/shared';
import { mapKeys ,columnMappings} from './column.mapper';


export async function getAccountIdByUserId(userId: string): Promise<string | ''> {
    const { data, error } = await supabase
      .from('users')
      .select('account_id')
      .eq('id', userId)
      .single();
  
      if (error || !data) {
        throw new Error('account not found for this user   ');
      }
    return data.account_id;
  }
  


export async function getUsersByAccountId(accountId: string): Promise<{ name: string; profile_image: string }[]> {
  const { data, error } = await supabase
    .from('users')
    .select('name, profile_image')
    .eq('account_id', accountId);

  if (error) {
    throw new Error(error.message);
  }

  return data || [];
}

export async function getAccountNameByAccountId(accountId: string): Promise<string> {
  const { data, error } = await supabase
    .from('accounts')
    .select('name')
    .eq('id', accountId)
    .single(); 
  if (error) {
    throw new Error(error.message);
  }

  return data.name.trim();
}


export async function getLocationsByAccountId(accountId: string): Promise<AccountLocation[]> {
  const { data, error } = await supabase
    .from('locations')
    .select('id, name, address, location_type')
    .eq('account_id', accountId);

  if (error) {
    throw new Error(error.message);
  }

  return (data || []).map((item) =>
    mapKeys<AccountLocation>(item, columnMappings.location.toCamel)
  );
}

export async function addLocationToAccount(accountId: string, location: {
  name: string;
  address: string;
  locationType: 'home' | 'inlaws' | 'parents' | 'friends' | 'other';
}): Promise<AccountLocation> {
  const { data, error } = await supabase
    .from('locations')
    .insert([
      {
        account_id: accountId,
        name: location.name,
        address: location.address,
        location_type: location.locationType,
      },
    ])
    .select() 
    .single(); 

  if (error) {
    throw new Error(error.message);
  }

  return data!;
}

export async function updateLocationInAccount(location: AccountLocation):
 Promise<{ id: string; name: string; address: string; location_type: string }> {
  const dbPayload = mapKeys(location, columnMappings.location.toSnake);
  const { data, error } = await supabase
    .from('locations')
    .update(dbPayload)
    .eq('id', dbPayload.id)
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  return data!;
}


