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
  const user_id = "04fc1787-e65f-43fc-bed9-4c6902d760ba";
  if (!user_id) throw new Error('Unauthorized');

  // שלב 1: שליפת כל האירועים של המשתמש (בלי paging)
  const { data: userEvents, error } = await supabase
    .from('user_events')
    .select('event_id')
    .eq('user_id', user_id);

  if (error) throw new Error(error.message);
  if (!userEvents || userEvents.length === 0) return [];

  const eventIds = userEvents.map(ue => ue.event_id);
  if (!eventIds || eventIds.length === 0) return [];

  // שלב 2: שליפת כל האירועים עצמם (בלי paging)
  const { data: events, error: eventsError } = await supabase
    .from('events')
    .select('*')
    .in('id', eventIds)
    .order('created_at', { ascending: true });

  if (eventsError) throw new Error(eventsError.message);
  if (!events) return [];

  // שלב 3: סינון ומיון (ב-controller)
  return events.map(row => mapKeys<Event>(row, columnMappings.events.toCamel));
}

// export async function getUserEventsWithFilter(
//   req: any, 
//   res: Response, 
//   page: number = 1, 
//   pageSize: number = 15, 
//   eventFilters?: Record<string, any> 
// ): Promise<Event[]> { 
//   //  const user_id = req.user?.userId; // שליפת userId מה-Middleware
//   const user_id ="04fc1787-e65f-43fc-bed9-4c6902d760ba"
//   if (!user_id) {
//   throw new Error('Unauthorized');
// }
//   // שלב 1: שליפת כל userEvents של המשתמש
//   const from = (page - 1) * pageSize; // חישוב האינדקס הראשון של הרשומות
//   const to = from + pageSize - 1; // חישוב האינדקס האחרון של הרשומות

// console.log('Connecting to Supabase...');
//   const { data: userEvents, error } = await supabase
//     .from('user_events') // שם הטבלה
//     .select('event_id') // שליפת eventId
//     .eq('user_id', user_id) // סינון לפי userId
    
//     .range(from, to); // קביעת טווח התוצאות

//   if (error) throw new Error(error.message); // זריקת שגיאה אם יש בעיה בשאילתא
//   if (!userEvents || userEvents.length === 0) return []; // החזרת מערך ריק אם אין אירועים

//   const eventIds = userEvents.map(ue => ue.event_id); // הפקת eventIds מתוך התוצאות

//   if (!eventIds || eventIds.length === 0) {
//   return [];
// }
//   // שלב 2: שליפת האירועים עצמם עם סינון נוסף
//   let query = supabase.from('events').select('*').in('id', eventIds) .order('created_at', { ascending: true }); // שליפת האירועים על סמך eventIds

//   const { data: events, error: eventsError } = await query; // ביצוע השאילתא
//   if (eventsError) throw new Error(eventsError.message); // זריקת שגיאה אם יש בעיה בשאילתא
 
// //  myevent.length = 0; // לרוקן את המערך לפני שמכניסים נתונים חדשים
// //   if (events) {
// //     myevent.push(...events);
// //   } 

//   return events || []; // החזרת האירועים או מערך ריק אם אין אירועים
// }

// אפשר למקם בקובץ utils או services

// אפשר להוסיף בקובץ events.service.ts או utils
export function filterTitle(events: Event[], title?: string): Event[] {
  console.log("filterTitle called with title:", title);
  
  if (!title) return events;
  return events.filter(event =>
    event.title.toLowerCase().includes(title.toLowerCase())
  );
}

export function filterByFromDate(events: Event[], fromDate?: Date): Event[] {
  console.log("filterByFromDate called with fromDate:", fromDate);
  
  if (!fromDate) return events;
  return events.filter(event => new Date(event.datetime) > fromDate);
}

export function filterByToDate(events: Event[], toDate?: Date): Event[] {
  console.log("filterByToDate called with toDate:", toDate);
  
  if (!toDate) return events;
  return events.filter(event => new Date(event.datetime) < toDate);
}

export function filterByMealTypes(events: Event[], mealTypes?: MealType[]): Event[] {
  console.log("filterByMealTypes called with mealTypes:", mealTypes);
  console.log('filterByMealTypes', mealTypes, events.map(e => e.mealType));
  console.log('mealTypes:', mealTypes, typeof mealTypes);
  console.log(events.map(e => e.mealType));
  if (!mealTypes || mealTypes.length === 0) return events;
  return events.filter(event => mealTypes.includes(event.mealType as MealType));
}

// פונקציות מיון
export function sortByname(events: Event[]) {
  console.log("sortByname called");
  
  return [...events].sort((a, b) => a.title.localeCompare(b.title));
}

export function sortBynameDescending(events: Event[]) {
  console.log("sortBynameDescending called");
  
  
  return [...events].sort((a, b) => b.title.localeCompare(a.title));
}

export function sortByDate(events: Event[]) {
  console.log("sortByDate called"); 
  return [...events].sort((a, b) => new Date(a.datetime).getTime() - new Date(b.datetime).getTime());
}

export function sortByDateDescending(events: Event[]) {
  console.log("sortByDateDescending called");
  
  return [...events].sort((a, b) => new Date(b.datetime).getTime() - new Date(a.datetime).getTime());
}

export function sortByMealType(events: Event[]) {
  console.log("sortByMealType called");
  
  return [...events].sort((a, b) => a.mealType.localeCompare(b.mealType));
}

 export function sortByMealTypeDescending(events: Event[]) {
  console.log("sortByMealTypeDescending called" );
  
  return [...events].sort((a, b) => b.mealType.localeCompare(a.mealType));
}
