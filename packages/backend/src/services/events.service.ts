// services/events.service.ts
import { Event } from '@eventix/shared';
import { supabase } from './database.service';

const tableName = 'events';

export async function getAllEvents(): Promise<Event[]> {
  console.log('🟡 Attempting to connect to Supabase and fetch events...');

  const { data, error } = await supabase
    .from(tableName)
    .select('*')
    .order('datetime', { ascending: true });

  if (error) {
    console.error('🔴 Failed to fetch events from Supabase:', error);
    throw new Error(error.message);
  }

  console.log(`🟢 Successfully fetched ${data?.length || 0} events from Supabase.`);
  return data as Event[];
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

  return data as Event;
}
