// import { User } from "@eventix/shared";
// // מיפויים לכל הטבלאות לפי הצורך
// export const columnMappings = {
//     events: {
//       toSnake: {
//         mealType: 'meal_type',
//         expectedCount: 'expected_count',
//         actualCount: 'actual_count',
//         createdBy: 'created_by',
//         createdAt: 'created_at',
//         updatedAt: 'updated_at',
//       } as const,
//       toCamel: {
//         meal_type: 'mealType',
//         expected_count: 'expectedCount',
//         actual_count: 'actualCount',
//         created_by: 'createdBy',
//         created_at: 'createdAt',
//         updated_at: 'updatedAt',
//       } as const,
//     },
//     users: {
//       toSnake: {
//         passwordHash: 'password_hash',
//         googleId: 'google_id',
//         dietaryRestrictions: 'dietary_restrictions',
//         createdAt: 'created_at',
//         updatedAt: 'updated_at'
//       } as unknown as Record<keyof User, string>,
//       toCamel: {
//         password_hash: 'passwordHash',
//         google_id: 'googleId',
//         dietary_restrictions: 'dietaryRestrictions',
//         created_at: 'createdAt',
//         updated_at: 'updatedAt'
//       } as unknown as Record<string, keyof User>,
//     },
//     menuActions: {
//       toSnake: {
//         eventId: 'event_id',
//         userId: 'user_id',
//         actionType: 'action_type',
//         actionData: 'action_data'
//       } as const,
//       toCamel: {
//         event_id: 'eventId',
//         user_id: 'userId',
//         action_type: 'actionType',
//         action_data: 'actionData'
//       } as const,
//     }
//     // ... אפשר להוסיף טבלאות נוספות כאן
//   };
//   // פונקציה גנרית להמרת מפתחות
//   export function mapKeys<T>(obj: any, map: Record<string, keyof T>): T {
//     return Object.fromEntries(
//       Object.entries(obj).map(([k, v]) => [map[k] || k, v])
//     ) as T;
//   }
import { User } from "@eventix/shared";

// מיפויים לכל הטבלאות לפי הצורך
export const columnMappings = {
  events: {
    toSnake: {
      mealType: 'meal_type',
      expectedCount: 'expected_count',
      actualCount: 'actual_count',
      createdBy: 'created_by',
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    } as const,
    toCamel: {
      meal_type: 'mealType',
      expected_count: 'expectedCount',
      actual_count: 'actualCount',
      created_by: 'createdBy',
      created_at: 'createdAt',
      updated_at: 'updatedAt',
    } as const,
  },
  users: {
    toSnake: {
      passwordHash: 'password_hash',
      googleId: 'google_id',
      dietaryRestrictions: 'dietary_restrictions',
      createdAt: 'created_at',
      updatedAt: 'updated_at'
    } as unknown as Record<keyof User, string>,
    toCamel: {
      password_hash: 'passwordHash',
      google_id: 'googleId',
      dietary_restrictions: 'dietaryRestrictions',
      created_at: 'createdAt',
      updated_at: 'updatedAt'
    } as unknown as Record<string, keyof User>,
  },
  menuActions: {
    toSnake: {
      eventId: 'event_id',
      userId: 'user_id',
      actionType: 'action_type',
      actionData: 'action_data'
    } as const,
    toCamel: {
      event_id: 'eventId',
      user_id: 'userId',
      action_type: 'actionType',
      action_data: 'actionData'
    } as const,
  }
  // ... אפשר להוסיף טבלאות נוספות כאן
};

// פונקציה גנרית להמרת מפתחות
export function mapKeys<T>(obj: any, map: Record<string, keyof T>): T {
  return Object.fromEntries(
    Object.entries(obj).map(([k, v]) => [map[k] || k, v])
  ) as T;
}

// פונקציה שמכינה את userData לפני שליחה ל-DB
export function prepareUserForInsert(userData: any): Record<string, any> {
  console.log("📦 userData לפני מיפוי:", userData);

  const allowedUserKeys = Object.keys(columnMappings.users.toSnake);
  const cleanedUserData = Object.fromEntries(
    Object.entries(userData).filter(([key]) => allowedUserKeys.includes(key))
  );

  const mappedUser = mapKeys(cleanedUserData, columnMappings.users.toSnake);

  console.log("📤 mappedUser שנשלח ל-DB:", mappedUser);
  return mappedUser;
}
