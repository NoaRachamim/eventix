import dotenv from 'dotenv';
dotenv.config();
console.log('JWT_SECRET =', process.env.JWT_SECRET);

import { columnMappings,mapKeys } from './column.mapper';
import { supabase } from './database.service';
import { Event } from '@eventix/shared';
import jwt from 'jsonwebtoken';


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





const JWT_SECRET = process.env.JWT_SECRET!;

export async function createEventShareLink(
  eventId: string,
  createdBy: string,
  accessLevel: string
): Promise<string> {
  // שלב 1: שולף את תאריך האירוע ממסד הנתונים
  const { data: event, error: eventError } = await supabase
    .from('events')
    .select('datetime')
    .eq('id', eventId)
    .single();

  if (eventError || !event) {
    throw new Error('Failed to fetch event datetime');
  }

  const expiresAt = new Date(event.datetime);

  // שלב 2: מייצר טוקן JWT עם פקיעת תוקף
  const token = jwt.sign(
    {
      eventId,
      createdBy,
      accessLevel,
    },
    JWT_SECRET,
    { expiresIn: Math.floor((expiresAt.getTime() - Date.now()) / 1000) } // שניות
  );

  // שלב 3: שומר במסד הנתונים
  const { error: insertError } = await supabase
    .from('share_link')
    .insert([
      {
        event_id: eventId,
        token: token,
        expiration_date: expiresAt.toISOString(),
        access_level: accessLevel,
        usage_count: 0,
        created_by: createdBy,
      },
    ]);

  if (insertError) {
  console.error('Insert error full details:', insertError);
  throw new Error(`Failed to save share link: ${insertError.message || JSON.stringify(insertError)}`);
}

  // שלב 4: מחזיר קישור וואטסאפ
  const link = `https://eventix.app/join?token=${token}`;
  const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(link)}`;
  return whatsappUrl;
}



export async function createEvent(event: Omit<Event, 'id' | 'actualCount'>): Promise<Event> {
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

   const newEvent = mapKeys<Event>(data, toCamel);

  // אם created_by לא קיים ב-Event, תעבירי אותו כאן, לדוגמה event.createdBy
  await createEventShareLink(newEvent.id, event.createdBy,'view_only');

  return newEvent;

}


async function testCreateEvent() {
  const eventData: Omit<Event, 'id' | 'actualCount'> = {
    title: "אירוע בדיקה",
    description: "תיאור לבדיקה",
    location: "תל אביב",
    datetime: new Date('2025-07-01T18:30:00Z'),
    language: "he",
    mealType: "meat",
    expectedCount: 50,
    createdBy: "04fc1787-e65f-43fc-bed9-4c6902d760ba",
    createdAt: new Date(),
    updatedAt: new Date()
  };

  try {
    const newEvent = await createEvent(eventData);
    console.log('אירוע נוצר בהצלחה:', newEvent);
  } catch (error) {
    if (error instanceof Error) {
      console.error('שגיאה ביצירת האירוע:', error.message);
    } else {
      console.error('שגיאה לא ידועה');
    }
  }
}

testCreateEvent();
