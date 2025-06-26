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
      passwordHash: 'password_hash',
      createdAt: 'created_at',
      updatedAt: 'updated_at',
    } as const,
    toCamel: {
      google_id: 'googleId',
      password_hash: 'passwordHash',
      created_at: 'createdAt',
      updated_at: 'updatedAt',
    } as const,
  }
};

// פונקציה גנרית להמרת מפתחות
export function mapKeys<T>(obj: any, map: Record<string, keyof T>): T {
  return Object.fromEntries(
    Object.entries(obj).map(([k, v]) => [map[k] || k, v])
  ) as T;
}
