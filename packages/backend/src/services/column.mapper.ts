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
        isLimited: 'is_limited',
      } as const,
      toCamel: {
        meal_type: 'mealType',
        expected_count: 'expectedCount',
        actual_count: 'actualCount',
        created_by: 'createdBy',
        created_at: 'createdAt',
        updated_at: 'updatedAt',
        is_limited: 'isLimited',
      } as const,
    },
    users: {
      toSnake: {
        // ...
      } as const,
      toCamel: {
        // ...
      } as const,
    },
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
  };
  
  // פונקציה גנרית להמרת מפתחות
  export function mapKeys<T>(obj: any, map: Record<string, keyof T>): T {
    return Object.fromEntries(
      Object.entries(obj).map(([k, v]) => [map[k] || k, v])
    ) as T;
  }
  