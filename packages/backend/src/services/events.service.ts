import { User } from '@eventix/shared';
import { columnMappings, mapKeys } from './column.mapper';
import { supabase } from './database.service';
import { Event } from '@eventix/shared';

// טבלת האירועים
const tableName = 'events';

const { toCamel: eventToCamel, toSnake: eventToSnake } = columnMappings.events;
const { toCamel: userToCamel, toSnake: userToSnake } = columnMappings.users;

export async function getAllEvents(): Promise<Event[]> {
  const { data, error } = await supabase
    .from(tableName)
    .select('*')
    .order('datetime', { ascending: true });

  if (error) {
    throw new Error(error.message);
  }

  if (!data) return [];

  return data.map(row => mapKeys<Event>(row, eventToCamel));
}

export async function getAllUser(): Promise<User[]> {
  console.log('Fetching all users 1');
  const { data, error } = await supabase
    .from('users')
    .select('*');

  if (error) {
    throw new Error(error.message);
  }

  if (!data) return [];

  return data.map(row => mapKeys<User>(row, userToCamel));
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

  return mapKeys<Event>(data, eventToCamel);
}

export async function createEvent(event: Omit<Event, 'id'>): Promise<Event> {
  const snakeCaseEvent = mapKeys(event, eventToSnake);
  const { data, error } = await supabase
    .from(tableName)
    .insert([snakeCaseEvent])
    .select()
    .single();

  if (error) {
    throw new Error(error.message);
  }

  if (!data) throw new Error('Failed to create event');

  return mapKeys<Event>(data, eventToCamel);
}