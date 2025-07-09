import dotenv from 'dotenv';
dotenv.config();
console.log('JWT_SECRET =', process.env.JWT_SECRET);

import { columnMappings, mapKeys } from './column.mapper';
import { supabase } from './database.service';
import { Event } from '@eventix/shared';
import jwt from 'jsonwebtoken';
import fs from 'fs';
import path from 'path';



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

export async function getEventPreviewHtml(id: string): Promise<string> {
  const { data: event, error } = await supabase
    .from('events')
    .select('id, title, description, thumbnail,linkevent')
    .eq('id', id)
    .single();

  if (error || !event) {
    throw new Error('אירוע לא נמצא');
  }

  
  const templatePath = path.join(__dirname, '../../event-template.html');

  if (!fs.existsSync(templatePath)) {
    throw new Error('קובץ התבנית לא נמצא: ' + templatePath);
  }

  const htmlTemplate = fs.readFileSync(templatePath, 'utf-8');

  return htmlTemplate
    .replace(/{{TITLE}}/g, event.title)
    .replace(/{{DESCRIPTION}}/g, event.description)
    .replace(/{{IMAGE}}/g, event.thumbnail)
    .replace(/{{URL}}/g, event.linkevent)
    .replace(/{{ID}}/g, event.id);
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

  // ש  מייצר טוקן JWT עם פקיעת תוקף
  const token = jwt.sign(
    {
      eventId,
      createdBy,
      accessLevel,
    },
    JWT_SECRET,
    { expiresIn: Math.floor((expiresAt.getTime() - Date.now()) / 1000) } // שניות
  );

  //  שומר במסד הנתונים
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



  return newEvent;

}



