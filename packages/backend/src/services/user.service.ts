// import { columnMappings, mapKeys } from './column.mapper';
// import { supabase } from './database.service';
// import { User, DietaryRestriction } from '@eventix/shared';
// const tableName = 'users';
// const tableName2 = 'dietaryRestrictions';
// const { toCamel } = columnMappings.users;
// export async function getUserById(id: string): Promise<User | null> {
//   // שליפת המשתמש
//   const { data, error } = await supabase
//     .from(tableName)
//     .select('*')
//     .eq('id', id)
//     .single();
//   if (error) {
//     if (error.code === 'PGRST116') return null;
//     throw new Error(error.message);
//   }
//   if (!data) return null;
//   // שליפת ההגבלות התזונתיות של המשתמש
//   const { data: dietaryData, error: dietaryError } = await supabase
//     .from(tableName2)
//     .select('*')
//     .eq('userId', id);
//   if (dietaryError) {
//     throw new Error(dietaryError.message);
//   }
//   // המרת מפתחות ל-camelCase
//   const user = mapKeys<User>(data, toCamel);
//   // הוספת ההגבלות התזונתיות לאובייקט המשתמש
//   return {
//     ...user,
//     dietaryRestrictions: dietaryData
//       ? dietaryData.map((d: any) => mapKeys<DietaryRestriction>(d, toCamel))
//       : [],
//   };
// }