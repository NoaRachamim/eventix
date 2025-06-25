import { columnMappings, mapKeys } from './column.mapper';
import { supabase } from './database.service';
import { Event } from '@eventix/shared';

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

//פונקציה של אפרת עזאני
export async function handleJoinEvent(userId: string, token: string): Promise<{
  status: number;
  body: object;
}> {

  // שלב 1: שליפת הטוקן
  const { data: shareLink, error: linkError } = await supabase
    .from('share_link')
    .select('*')
    .eq('token', token)
    .single();

  console.log("shareLink", shareLink);
  if (linkError || !shareLink) {
    return { status: 404, body: { success: false, error: 'Invalid or expired link' } };
  }

  const { event_id, expiration_date, access_level } = shareLink;

  // שלב 2: בדיקת תוקף
  if (expiration_date && new Date(expiration_date) < new Date()) {
    return { status: 410, body: { success: false, error: 'Link has expired' } };
  }

  // שלב 3: הרשאה
  if (access_level === 'view_only') {
    return { status: 403, body: { success: false, error: 'View-only access' } };
  }

  //  שלב 4: האם כבר הצטרף
  const { data: existing } = await supabase
    .from('user_events')
    .select('*')
    .eq('user_id', userId)
    .eq('event_id', event_id)
    .maybeSingle();

  if (existing) {
    return { status: 409, body: { success: false, error: 'User already joined this event' } };
  }

  //  שלב 5: בדיקה שמספר המשתתפים לא חרג מהמותר
  // const { data: eventData, error: eventError } = await supabase
  //   .from('events')
  //   //       מספר צפוי      מספר בפועל
  //   .select('actual_count, expected_count')
  //   .eq('id', event_id)
  //   .single();

  // if (eventError || !eventData) {
  //   return { status: 500, body: { success: false, error: 'Failed to fetch event data' } };
  // }

  // const { actual_count, expected_count } = eventData;

  // if (actual_count + 1 > expected_count) {
  //   return { status: 403, body: { success: false, error: 'Event is full' } };
  // }


  // שלב 6: יצירה
  const { data: inserted, error: insertError } = await supabase
    .from('user_events')
    .insert([{
      user_id: userId,
      event_id,
      role: 'participant',
      joined_at: new Date().toISOString()
    }])
    .select()
    .single();

  if (insertError) {
    return { status: 500, body: { success: false, error: 'Failed to join event' } };
  }
  return { status: 201, body: { success: true, data: inserted } };
}
