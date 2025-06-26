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
      googleId: 'google_id',
      email: 'email',
      name: 'name',
      passwordHash: 'password_hash',
      createdAt: 'created_at',
      updatedAt: 'updated_at',
      language: 'language',
      
    
    }as const,
    toCamel: {
      google_id: 'googleId',
      email: 'email',
      name: 'name',
      password_hash: 'passwordHash',
      created_at: 'createdAt',
      updated_at: 'updatedAt',
      language: 'language',
      
    }as const,
  },
  userDietaryRestriction: {
  toSnake: {
    userId: 'user_id',
    dietaryRestrictionId: 'dietary_restriction_id',
  },
  toCamel: {
    user_id: 'userId',
    dietary_restriction_id: 'dietaryRestrictionId',
  },
},

    // ... אפשר להוסיף טבלאות נוספות כאן
  };
  
  // פונקציה גנרית להמרת מפתחות
  export function mapKeys<T>(obj: any, map: Record<string, keyof T>): T {
    return Object.fromEntries(
      Object.entries(obj).map(([k, v]) => [map[k] || k, v])
    ) as T;
  }




