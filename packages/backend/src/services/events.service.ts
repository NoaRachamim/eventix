import { columnMappings,mapKeys } from './column.mapper';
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

export async function deleteEvent(id: string, userId: string): Promise<void> {
  // שלב 1: שליפת האירוע
  const event = await getEventById(id);
  if (!event) {
    throw new Error('Event not found');
  }
  // שלב 2: בדיקת הרשאה
    const { data: user, error: userError } = await supabase
    .from('user_events').select('*')
    .eq('event_id', id).eq('user_id', userId).eq('role', 'admin');
  if (userError) throw new Error(userError.message);
  if (!user) {
    throw new Error('Permission denied: User is not registered for this event');
  }
  // if (event.createdBy.toString() !== userId) {
  //   throw new Error('Permission denied: Only the organizer can delete this event');
  // }

  // שלב 3: שליפת כל המשתתפים לפני מחיקה
  const { data: participants, error: participantsError } = await supabase
    .from('user_events')
    .select('user_id, users(email)')
    .eq('event_id', id);
  if (participantsError) throw new Error(participantsError.message);

  // שלב 4: מחיקת user_events
  const { error: userEventsError } = await supabase
    .from('user_events')
    .delete()
    .eq('event_id', id);
  if (userEventsError) throw new Error(userEventsError.message);

  // שלב 5: מחיקת menuaction
  const { error: menuActionError } = await supabase
    .from('menuaction')
    .delete()
    .eq('eventid', id);
  if (menuActionError) throw new Error(menuActionError.message);

  // שלב 6: מחיקת shared_link
  const { error: sharedLinkError } = await supabase
    .from('share_link')
    .delete()
    .eq('event_id', id);
  if (sharedLinkError) throw new Error(sharedLinkError.message+'shared_link'+id);

  // שלב 7: מחיקת האירוע עצמו
  const { error } = await supabase
    .from(tableName)
    .delete()
    .eq('id', id);
  if (error) {
    throw new Error(error.message);
  }

  // שלב 8: שליחת עדכון במייל לכל המשתתפים
  const emails = participants
    ?.map((p: any) => p.users?.email)
    .filter((email: string | undefined) => !!email);

  if (emails && emails.length > 0) {
    // await sendEventDeletedEmail(event, emails);
  }
}
export async function updateEvent(id: string, updates: Partial<Event>, userId: string): Promise<Event> {
  // שלב 1: שליפת האירוע
  const event = await getEventById(id);
  if (!event) {
    throw new Error('Event not found');
  }
  
  // // שלב 2: בדיקת הרשאה
  const { data: user, error: userError } = await supabase
    .from('user_events').select('*')
    .eq('event_id', id).eq('user_id', userId).eq('role', 'admin');
  if (userError) throw new Error(userError.message);
  if (!user) {
    throw new Error('Permission denied: User is not registered for this event');
  }
  // if (event.createdBy.toString() !== userId) {
  //   throw new Error('Permission denied: Only the organizer can update this event');
  // }
  // שלב 3: עדכון האירוע
  const snakeCaseUpdates = mapKeys(updates, toSnake);
  const { data, error } = await supabase
    .from(tableName)
    .update(snakeCaseUpdates)
    .eq('id', id)
    .select()
    .single();
  if (error) {
    console.log(error);
    
    throw new Error(error.message);
  }
  if (!data) throw new Error('Failed to update event');
  return mapKeys<Event>(data, toCamel);
}