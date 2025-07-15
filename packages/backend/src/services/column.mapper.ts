import { MenuAction, MenuActionData, User } from "@eventix/shared";
import { time } from "console";
export const columnMappings = {
    // events: {
    //   toSnake: {
    //     mealType: 'meal_type',
    //     expectedCount: 'expected_count',
    //     // actualCount: 'actual_count',
    //     createdBy: 'created_by',
    //     createdAt: 'created_at',
    //     updatedAt: 'updated_at',
    //     isLimited: 'is_limited',
    //   } as const,
    //   toCamel: {
    //     meal_type: 'mealType',
    //     expected_count: 'expectedCount',
    //     // actual_count: 'actualCount',
    //     created_by: 'createdBy',
    //     created_at: 'createdAt',
    //     updated_at: 'updatedAt',
    //     is_limited: 'isLimited',
    //   } as const,
    // },


    /*
    users: {
      toSnake: {
        // ...
      } as const,
      toCamel: {
        // ...
      } as const,
    },
    */


    user_events:{
 toSnake: {
        id: 'id',
        userId: 'user_id',
        eventId: 'event_id',
        role: 'role',
        joinedAt: 'joined_at',
      } as const,
      toCamel: {
        id: 'id',
        user_id: 'userId',
        event_id: 'eventId',
        role: 'role',
        joined_at: 'joinedAt',
       
      } as const,
    }
    // ... אפשר להוסיף טבלאות נוספות כאן
,


  events: {
    toSnake: {
      mealType: 'meal_type',
      expectedCount: 'expected_count',
      createdBy: 'created_by',
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      isLimited: 'is_limited',
    } as const,
    toCamel: {
      meal_type: 'mealType',
      expected_count: 'expectedCount',
      created_by: 'createdBy',
      created_at: 'createdAt',
      updated_at: 'updatedAt',
      is_limited: 'isLimited',
    } as const,
  },
  


  userDietaryRestriction: {
    toSnake: {
      userId: 'user_id',
      dietaryRestrictionId: 'dietary_restrictionId',
    } as const,
    toCamel: {
      user_id: 'userId',
      dietary_restrictionId: 'dietaryRestrictionId',  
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
  }, // סגירת האובייקט users
  shareLinks: {
    toCamel: {
      event_id: 'eventId',
      created_by: 'createdBy',
      expiration_date: 'expirationDate',
      access_level: 'accessLevel',
      usage_count: 'usageCount',
      created_at: 'createdAt',
    },
    toSnake: {
      eventId: 'event_id',
      createdBy: 'created_by',
      expirationDate: 'expiration_date',
      accessLevel: 'access_level',
      usageCount: 'usage_count',
      createdAt: 'created_at',
    },
  },
  menuActions: {
    toSnake: {
      eventId: 'eventid',
      userId: 'userid',
      actionType: 'actiontype',
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    } as unknown as Record<string, keyof MenuAction>,
    toCamel: {
      eventid: 'eventId',
      userid: 'userId',
      actiontype: 'actionType',
      created_at: 'createdAt',
      updated_at: 'updatedAt',
    } as unknown as Record<string, keyof MenuAction>,
  },
  menuActionsData: {
    toSnake: {
      itemId: 'itemid',
      assignedTo: 'assignedto',
      categoryId: 'categoryid',
      newPosition: 'newposition',
      isCategory: 'iscategory',
    } as const,
    toCamel: {
      itemid: 'itemId',
      assignedto: 'assignedTo',
      categoryid: 'categoryId',
      newposition: 'newPosition',
      iscategory: 'isCategory',
    } as const,
  },
  location: {
    toSnake: {
      id: 'id',
      name: 'name',
      address: 'address',
      locationType: 'location_type',
    }as const,
    toCamel: {
      id: 'id',
      name: 'name',
      address: 'address',
      location_type: 'locationType',
    }as const,
  },
} 
  

  // ... אפשר להוסיף טבלאות נוספות כאן


// פונקציה גנרית להמרת מפתחות
export function mapKeys<T>(obj: any, map: Record<string, keyof T>): T {
  return Object.fromEntries(
    Object.entries(obj).map(([k, v]) => [map[k] || k, v])
  ) as T;
}
