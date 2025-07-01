import { columnMappings,mapKeys } from './column.mapper';
import { supabase } from './database.service';
import { Event,Attendee } from '@eventix/shared/src';

// טבלת האירועים
const tableName = 'events';
//טבלת הקישורים
const shareLinksTableName = 'share_link';

const { toCamel, toSnake } = columnMappings.events;
const { toCamel: shareLinkToCamel, toSnake: shareLinkToSnake } = columnMappings.shareLinks;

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


export async function getEventAttendees(eventId: string): Promise<Attendee[]> {
  const { data, error } = await supabase
    .from('user_events')
    .select(`
      users!inner(
        name,
        user_dietary_restriction(
          dietary_restriction(name)
        )
      )
    `)
    .eq('event_id', eventId);
  if (error) {
    throw new Error(`Failed to fetch user names for event ${eventId}: ${error.message}`);
  }
  return (data || []).map((row: any) => ({
    name: row.users.name,
    dietaryRestrictions: row.users.user_dietary_restriction?.map(
      (r: any) => r.dietary_restriction.name
    ) || []
  }));
}