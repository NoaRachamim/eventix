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

  shareLink: {
    toSnake: {
      eventId: 'event_id',
      token: 'token',
      expirationDate: 'expiration_date',
      accessLevel: 'access_level',
      usageCount: 'usage_count',
      createdBy: 'created_by',
      createdAt: 'created_at',
    } as const,
    toCamel: {
      event_id: 'eventId',
      token: 'token',
      expiration_date: 'expirationDate',
      access_level: 'accessLevel',
      usage_count: 'usageCount',
      created_by: 'createdBy',
      created_at: 'createdAt',
    } as const,
  },

  users: {
    toSnake: {
      // ...
    } as const,
    toCamel: {
      // ...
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
