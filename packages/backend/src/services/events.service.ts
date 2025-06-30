import { columnMappings,mapKeys } from './column.mapper';
import { supabase } from './database.service';
import { Event, MealType } from '@eventix/shared';
import { log } from 'console';
import { subDays, addDays } from 'date-fns';
import { Request, Response, NextFunction } from "express";



// טבלת האירועים
const tableName = 'events';
const tableName2='user_events'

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


const myevent:Event[]=[]

export async function getUserEventsWithFilter(
  req: any, 
  res: Response, 
  page: number = 1, 
  pageSize: number = 15, 
  eventFilters?: Record<string, any> 
): Promise<Event[]> { 
   const user_id = req.user?.userId; // שליפת userId מה-Middleware

  if (!user_id) {
  throw new Error('Unauthorized');
}
  // שלב 1: שליפת כל userEvents של המשתמש
  const from = (page - 1) * pageSize; // חישוב האינדקס הראשון של הרשומות
  const to = from + pageSize - 1; // חישוב האינדקס האחרון של הרשומות

  const { data: userEvents, error } = await supabase
    .from('user_events') // שם הטבלה
    .select('event_id') // שליפת eventId
    .eq('user_id', user_id) // סינון לפי userId
    
    .range(from, to); // קביעת טווח התוצאות

  if (error) throw new Error(error.message); // זריקת שגיאה אם יש בעיה בשאילתא
  if (!userEvents || userEvents.length === 0) return []; // החזרת מערך ריק אם אין אירועים

  const eventIds = userEvents.map(ue => ue.event_id); // הפקת eventIds מתוך התוצאות

  // שלב 2: שליפת האירועים עצמם עם סינון נוסף
  let query = supabase.from('events').select('*').in('id', eventIds); // שליפת האירועים על סמך eventIds

  const { data: events, error: eventsError } = await query; // ביצוע השאילתא
  if (eventsError) throw new Error(eventsError.message); // זריקת שגיאה אם יש בעיה בשאילתא
 
 myevent.length = 0; // לרוקן את המערך לפני שמכניסים נתונים חדשים
  if (events) {
    myevent.push(...events);
  } 

  return events || []; // החזרת האירועים או מערך ריק אם אין אירועים
}
// אפשר למקם בקובץ utils או services


// אפשר להוסיף בקובץ events.service.ts או utils

export function filterTitle(title?: string): Event[] {
  if (!title) {
    return myevent; // אם לא התקבל title, מחזירים את כל המערך
  }
  return myevent.filter(event =>
    event.title.toLowerCase().includes(title.toLowerCase())
  );
}

// אפשר להוסיף בקובץ events.service.ts או utils

export function filterByFromDate(fromDate?: Date): Event[] {
  if (!fromDate) {
    return myevent; // אם לא התקבל fromDate, מחזירים את כל המערך
  }
  return myevent.filter(event => {
    // נניח ש-event.datetime הוא מסוג Date או מחרוזת תאריך תקינה
    return new Date(event.datetime) > fromDate;
  });
}

// אפשר להוסיף בקובץ events.service.ts או utils

export function filterByToDate(toDate?: Date): Event[] {
  if (!toDate) {
    return myevent; // אם לא התקבל toDate, מחזירים את כל המערך
  }
  return myevent.filter(event => {
    // נניח ש-event.datetime הוא מסוג Date או מחרוזת תאריך תקינה
    return new Date(event.datetime) < toDate;
  });
}

export function filterByMealTypes(mealTypes?: MealType[]): Event[] {
  if (!mealTypes || mealTypes.length === 0) {
    return myevent; // אם לא נבחר כלום, מחזירים את כל המערך
  }
  return myevent.filter(event => mealTypes.includes(event.mealType));
}
