import { supabase } from './database.service';
import{DietaryRestriction} from '@eventix/shared';
const tableName = 'dietary_restriction';
export async  function getAllDietaryRestrictions(): Promise<DietaryRestriction[]> {
  const { data, error } = await supabase
    .from(tableName)
    .select('name');
  
  if (error) {
    throw new Error(error.message);
  }
  
  if (!data) return [];
  
  return data.map((item: any) => ({
    id: item.id,
    name: item.name,
    description: item.description,
  }));
}