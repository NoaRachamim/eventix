import { columnMappings,mapKeys } from './column.mapper';
import { supabase } from './database.service';
import { Event } from '@eventix/shared';
import { subDays, addDays } from 'date-fns';
// טבלת האירועים
const tableName = 'events';

const { toCamel, toSnake } = columnMappings.events;

export async function getAllEvents(): Promise<Event[]> {
  const { data, error } = await supabase
    .from(tableName)
    .select('*')
    .order('datetime', { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  if (!data) return [];

  return data.map(row => mapKeys<Event>(row, toCamel));
}

export async function getEventById(id: string): Promise<Event | null> {
  const { data, error } = await supabase
    .from(tableName)
    .select('*')
    .eq('id', id)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null;
    throw new Error(error.message);
  }

  if (!data) return null;

  return mapKeys<Event>(data, toCamel);
}

export async function createEvent(event: Omit<Event, 'id'>): Promise<Event> {
  const snakeCaseEvent = mapKeys(event, toSnake);
  const { data, error } = await supabase
    .from(tableName)
    .insert([snakeCaseEvent])
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  if (!data) throw new Error('Failed to create event');

  return mapKeys<Event>(data, toCamel);
}

export async function getFilteredEvents(userId: string, startDate?: Date, endDate?: Date, additionalFilters?: Record<string, any>): Promise<Event[]> {
  const today = new Date();
  let query = supabase
    .from(tableName)
    .select('*')
    .eq('user_id', userId); // סינון לפי userId

  // הגדרת תאריכים לסינון
  if (startDate && endDate) {
    // אם יש תאריך התחלה ותאריך סיום
    query = query.gte('date', startDate.toISOString().split('T')[0]).lte('date', endDate.toISOString().split('T')[0]);
  } else if (startDate) {
    // אם יש רק תאריך התחלה
    query = query.gte('date', startDate.toISOString().split('T')[0]);
  } else if (endDate) {
    // אם יש רק תאריך סיום
    query = query.lte('date', endDate.toISOString().split('T')[0]);
  } else {
    // אם אין תאריכים, סינון משבוע שעבר עד שבוע הבא
    const weekStart = subDays(today, 7);
    const weekEnd = addDays(today, 7);
    query = query.gte('date', weekStart.toISOString().split('T')[0]).lte('date', weekEnd.toISOString().split('T')[0]);
  }

  // סינון לפי פרמטרים נוספים
  if (additionalFilters) {
    Object.keys(additionalFilters).forEach(key => {
      if (key === 'type' && ['meet', 'milk'].includes(additionalFilters[key])) {
        query = query.eq(key, additionalFilters[key]);
      }
      if (key === 'name') {
        query = query.ilike('name', `%${additionalFilters[key]}%`); // סינון לפי שם
      }
      // ניתן להוסיף כאן עוד פרמטרים רציונליים נוספים
    });
  }

  const { data, error } = await query; // הוספת await כאן

  if (error) {
    throw new Error(error.message);
  }

  if (!data) return [];

  return data.map(row => mapKeys<Event>(row, toCamel));
}


// export async function getFilteredEvents(userId: string, startDate?: Date, endDate?: Date, additionalFilters?: Record<string, any>): Promise<Event[]> {
//   const today = new Date();
//   let query = supabase
//     .from(tableName)
//     .select('*')
//     .eq('user_id', userId); // סינון לפי userId

//   // הגדרת תאריכים לסינון
//   if (startDate && endDate) {
//     // אם יש תאריך התחלה ותאריך סיום
//     query = query.gte('date', startDate.toISOString().split('T')[0]).lte('date', endDate.toISOString().split('T')[0]);
//   } else if (startDate) {
//     // אם יש רק תאריך התחלה
//     query = query.gte('date', startDate.toISOString().split('T')[0]);
//   } else if (endDate) {
//     // אם יש רק תאריך סיום
//     query = query.lte('date', endDate.toISOString().split('T')[0]);
//   } else {
//     // אם אין תאריכים, סינון משבוע שעבר עד שבוע הבא
//     const weekStart = subDays(today, 7);
//     const weekEnd = addDays(today, 7);
//     query = query.gte('date', weekStart.toISOString().split('T')[0]).lte('date', weekEnd.toISOString().split('T')[0]);
//   }

//   // סינון לפי פרמטרים נוספים
//   if (additionalFilters) {
//     Object.keys(additionalFilters).forEach(key => {
//       if (key === 'type' && ['meet', 'milk'].includes(additionalFilters[key])) {
//         query = query.eq(key, additionalFilters[key]);
//       }
//       if (key === 'name') {
//         query = query.ilike('name', `%${additionalFilters[key]}%`); // סינון לפי שם
//       }
//       // ניתן להוסיף כאן עוד פרמטרים רציונליים נוספים
//     });
//   }

//   const { data, error } = await query;

//   if (error) {
//     throw new Error(error.message);
//   }

//   if (!data) return [];

//   return data.map(row => mapKeys<Event>(row, toCamel));
// }

