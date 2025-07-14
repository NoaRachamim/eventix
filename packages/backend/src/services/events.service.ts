// import { Attendee, Event } from '@eventix/shared/src/types';
// import { columnMappings, mapKeys } from './column.mapper';
// import { supabase } from './database.service';
// <<<<<<< HEAD
// import fs from 'fs';
// import path from 'path';
// import jwt from 'jsonwebtoken';


// import dotenv from 'dotenv';
// dotenv.config();
// console.log('JWT_SECRET =', process.env.JWT_SECRET);


// =======
// import jwt from 'jsonwebtoken';
// import { send } from 'process';
// import { sendMail } from './email.Service';
// >>>>>>> main


// // טבלת האירועים
// const tableName = 'events';
// //טבלת הקישורים
// const shareLinksTableName = 'share_link';
// const { toCamel, toSnake } = columnMappings.events;
// const { toCamel: shareLinkToCamel, toSnake: shareLinkToSnake } = columnMappings.shareLinks;
// <<<<<<< HEAD
// //גיטי צריכה לעשותא ת זה
// =======


// //גיטי צריכה לעשות את זה
// >>>>>>> main
// export async function getAllEvents(page = 1, limit = 5): Promise<{
//   data: Event[];
//   totalItems: number;
//   totalPages: number;
// }> {
//   const from = (page - 1) * limit;
//   const to = from + limit - 1;
// <<<<<<< HEAD
//   const { data, error, count } = await supabase
//     .from(tableName)
//     .select('*', { count: 'exact' })
//     .order('datetime', { ascending: true })
//     .range(from, to);
//   if (error) throw new Error(error.message);
// =======

//   // שליפת האירועים של הדף הנוכחי
//   const { data, error, count } = await supabase
//     .from(tableName)
//     .select('*', { count: 'exact' }) // נדרש לקבל גם את הספירה הכוללת
//     .order('datetime', { ascending: true })
//     .range(from, to);

//   if (error) {
//     throw new Error(error.message);
//   }

// >>>>>>> main
//   const mapped = (data || []).map(row => mapKeys<Event>(row, toCamel as unknown as Record<string, keyof Event>));
//   const totalItems = count || 0;
//   const totalPages = Math.ceil(totalItems / limit);
//   return {
//     data: mapped,
//     totalItems,
//     totalPages,
//   };
// }
// <<<<<<< HEAD
// // public async getAllEvents( page = 1, limit = 10): Promise<Event[]> {
// //   const { data, error } = await supabase
// //     .from(tableName)
// //     .select('*')
// //     .order('datetime', { ascending: true });
// //   if (error) {
// //     throw new Error(error.message);
// //   }
// //   if (!data) return [];
// //   return data.map(row => mapKeys<Event>(row, toCamel));
// // }
// export async function getEventById(id: string): Promise<Event | null> {
// =======


// export async  function getEventById(id: string): Promise<Event | null> {
// >>>>>>> main
//   const { data, error } = await supabase
//     .from(tableName)
//     .select('*')
//     .eq('id', id)
//     .single();
// <<<<<<< HEAD
// =======

// >>>>>>> main
//   if (error) {
//     if (error.code === 'PGRST116') return null;
//     throw new Error(error.message);
//   }
// <<<<<<< HEAD
//   if (!data) return null;
//   return mapKeys<Event>(data, toCamel as unknown as Record<string, keyof Event>);
// }
// export async function createEvent(event: Omit<Event, 'id'>): Promise<Event> {
//   const snakeCaseEvent = mapKeys(event, toSnake);
// =======

//   if (!data) return null;

//   return mapKeys<Event>(data, toCamel as unknown as Record<string, keyof Event>);
// }

// export async function createEvent(event: Omit<Event, 'id'>): Promise<Event> {
//   const snakeCaseEvent = mapKeys(event, toSnake);

// >>>>>>> main
//   const { data, error } = await supabase
//     .from(tableName)
//     .insert([snakeCaseEvent])
//     .select()
//     .single();
// <<<<<<< HEAD
//   if (error) {
//     throw new Error(error.message);
//   }
//   if (!data) throw new Error('Failed to create event');
//   return mapKeys<Event>(data, toCamel as unknown as Record<string, keyof Event>);
// }
// export async function getParticipantOfEvent(id: string): Promise<Object[] | undefined> {
// =======

//   if (error) {
//     throw new Error(error.message);
//   }

//   if (!data) throw new Error('Failed to create event');

//   return mapKeys<Event>(data, toCamel as unknown as Record<string, keyof Event>);
// }


// export async function getParticipantOfEvent(id: string): Promise<Object[] | undefined> {

// >>>>>>> main
//   // שליפת כל רשומות user_event עם ה־eventId
//   const { data: userEvents, error: error } = await supabase
//     .from('user_events')
//     .select('user_id')
//     .eq('event_id', id);
// <<<<<<< HEAD
//   if (error) throw new Error(error.message);
//   if (!userEvents || userEvents.length === 0) return [];
//   const userIds = userEvents.map(ue => ue.user_id);
// =======

//   if (error) throw new Error(error.message);
//   if (!userEvents || userEvents.length === 0) return [];

//   const userIds = userEvents.map(ue => ue.user_id);

// >>>>>>> main
//   const { data: users, error: userError } = await supabase
//     .from('users')
//     .select('id, name')
//     .in('id', userIds);
// <<<<<<< HEAD
//   if (userError) throw new Error(userError.message);
// =======

//   if (userError) throw new Error(userError.message);

// >>>>>>> main
//   const { data: Userrequirements, error: reqUserError } = await supabase
//     .from('user_dietary_restriction')
//     .select('user_id, dietary_restrictionId')
//     .in('user_id', userIds);
// <<<<<<< HEAD
//   if (reqUserError) throw new Error(reqUserError.message);
//   const UserrequirementsId = Userrequirements.map(ue => ue.dietary_restrictionId);
// =======

//   if (reqUserError) throw new Error(reqUserError.message);

//   const UserrequirementsId = Userrequirements.map(ue => ue.dietary_restrictionId);

// >>>>>>> main
//   const { data: requirement, error: reqError } = await supabase
//     .from('dietary_restriction')
//     .select('id,name, description')
//     .in('id', UserrequirementsId);
// <<<<<<< HEAD
//   if (reqError) throw new Error(reqError.message);
//   const result = users.map(user => {
//     const userRequirement = Userrequirements.filter(ur => ur.user_id === user.id);
// =======

//   if (reqError) throw new Error(reqError.message);

//   const result = users.map(user => {
//     const userRequirement = Userrequirements.filter(ur => ur.user_id === user.id);

// >>>>>>> main
//     const requirementDetails = userRequirement.map(ur => {
//       const req = requirement.find(r => r.id === ur.dietary_restrictionId);
//       return {
//         requirementName: req?.name || 'אין דרישה',
//         requirementDescription: req?.description || 'אין תיאור של דרישה',
//       };
//     });
// <<<<<<< HEAD
// =======

// >>>>>>> main
//     return {
//       userId: user.id,
//       userName: user.name,
//       requirements: requirementDetails
//     };
//   });
// <<<<<<< HEAD
//   return result;
// }
// export async function deleteEvent(id: string, userId: string): Promise<void> {
// =======

//   return result;
// }
//   export async function deleteEvent(id: string, userId: string): Promise<void> {

//   // שלב 1: שליפת האירוע
//   const event = await getEventById(id);
//   if (!event) {
//     throw new Error('Event not found');
//   }
//   // שלב 2: בדיקת הרשאה

//   //   const { data: user, error: userError } = await supabase
//   //   .from('user_events').select('user_id')
//   //   .eq('event_id', id).eq('user_id', userId).eq('role', 'admin');
//   //   console.log("user:"+user+"-----------------------------"+"userError:"+userError);
//   // // console.log("user:"+user+"-----------------------------"+"userError:"+userError);
//   // if (userError) {
//   //    console.log("-------------------4444"+user+"123456");
//   //   throw new Error(userError.message);
//   // }
//   // if (!user || user.length === 0) {
//   //   console.log("-------------------------"+user+"123456");
//   //   throw new Error('Permission denied: User is not registered for this event'+user);
//   // }
//   if (event.createdBy.toString() !== userId) {
//     throw new Error('Permission denied: Only the organizer can delete this event');
//   }
//   // שלב 3: שליפת כל המשתתפים לפני מחיקה
//   const { data: participants, error: participantsError } = await supabase
//     .from('user_events')
//     .select('user_id, users(email)')
//     .eq('event_id', id);
//   if (participantsError) throw new Error(participantsError.message);

//     const { data: user, error: userError } = await supabase
//     .from('user_events').select('user_id')
//     .eq('event_id', id).eq('user_id', userId).eq('role', 'admin')
    
//   if (userError) {
//     throw new Error(userError.message);
//   }
//   if (!user || user.length === 0) {
//     throw new Error('Permission denied: Only the organizer can delete this event');
//   }
//   // if (event.createdBy.toString() !== userId) {
//   //   throw new Error('Permission denied: Only the organizer can delete this event');
//   // }

//   // שלב 3: שליפת כל המשתתפים שרוצים לקבל עדכון לפני מחיקה
// const { data: participants, error: participantsError } = await supabase
//   .from('user_events')
//   .select('user_id, users(email)')
//   .eq('event_id', id);

// if (participantsError) throw new Error(participantsError.message);

// const userIds = participants.map((p: any) => p.user_id);
// console.log('User IDs to notify:', userIds);

// // שלב 3.1: שליפת משתמשים שמעדיפים לקבל עדכון על מחיקה
// const { data: notifyUsers, error: notifyError } = await supabase
//   .from('notification_preferences')
//   .select('user_id')
//   .in('user_id', userIds)
//   .eq('notify_delete_event',1);

// if (notifyError) throw new Error(notifyError.message);
// console.log('notifyUsers:', notifyUsers);
// const notifyUserIds = notifyUsers.map((n: any) => n.user_id);

// // שלב 3.2: סינון המיילים של המשתמשים שרוצים לקבל עדכון
// const emails = participants
//   .filter((p: any) => notifyUserIds.includes(p.user_id))
//   .map((p: any) => p.users?.email)
//   .filter((email: string | undefined) => !!email);

//   // שלב 4: מחיקת user_events
//   const { error: userEventsError } = await supabase
//     .from('user_events')
//     .delete()
//     .eq('event_id', id);
//   if (userEventsError) throw new Error(userEventsError.message);
//   // שלב 5: מחיקת menuaction
//   const { error: menuActionError } = await supabase
//     .from('menuaction')
//     .delete()
//     .eq('eventid', id);
//   if (menuActionError) throw new Error(menuActionError.message);
//   // שלב 6: מחיקת shared_link
//   const { error: sharedLinkError } = await supabase
//     .from('share_link')
//     .delete()
//     .eq('event_id', id);
//   if (sharedLinkError) throw new Error(sharedLinkError.message + 'shared_link' + id);
//   // שלב 7: מחיקת האירוע עצמו
//   const { error } = await supabase
//     .from(tableName)
//     .delete()
//     .eq('id', id);
//   if (error) {
//     throw new Error(error.message);
//   }
//   // שלב 8: שליחת עדכון במייל לכל המשתתפים

//   const emails = participants
//     ?.map((p: any) => p.users?.email)
//     .filter((email: string | undefined) => !!email);

//   console.log(emails);

//   if (emails && emails.length > 0) {
//     for (const email of emails) {
//       console.log(`Sending email to ${email}: The event with ID ${id} has been deleted.`);
//       sendMail(email, 'Event Deleted', `The event with ID ${id} has been deleted.`);

//     }
//   }
// }

// // public async  updateEvent(id: string, updates: Partial<Event>, userId: string): Promise<Event> {
// //   // שלב 1: שליפת האירוע
// //   const event = await this.getEventById(id);
// //   if (!event) {
// //     throw new Error('Event not found');
// //   }
// //   // // שלב 2: בדיקת הרשאה
// //   const { data: user, error: userError } = await supabase
// //     .from('user_events').select('*')
// //     .eq('event_id', id).eq('user_id', userId).eq('role', 'admin');
// //   if (userError) throw new Error(userError.message);
// //   if (!user) {
// //     throw new Error('Permission denied: User is not registered for this event');
// //   }
// //   // if (event.createdBy.toString() !== userId) {
// //   //   throw new Error('Permission denied: Only the organizer can update this event');
// //   // }
// //   // שלב 3: עדכון האירוע
// //   const snakeCaseUpdates = mapKeys(updates, toSnake);
// //   const { data, error } = await supabase
// //     .from(tableName)
// //     .update(snakeCaseUpdates)
// //     .eq('id', id)
// //     .select()
// //     .single();
// //   if (error) {
// //     console.log(error);
// //     throw new Error(error.message);
// //   }
// //   if (!data) throw new Error('Failed to update event');
// //   return mapKeys<Event>(data, toCamel);
// // }
// export async function updateEvent(id: string, updatedFields: Partial<Event>): Promise<Event> {
//   const snakeFields = mapKeys(updatedFields, toSnake);
//   const { data, error } = await supabase
//     .from(tableName)
//     .update(snakeFields)
//     .eq('id', id)
//     .select()
//     .single();
//   if (error || !data) throw new Error(error?.message || 'Failed to update event');
//   return mapKeys<Event>(data, toCamel);
// }

// export async function  updateEvent(id: string, updates: Partial<Event>, userId: string): Promise<Event> {
//   // שלב 1: שליפת האירוע
//   const event = await getEventById(id);
//   if (!event) {
//     throw new Error('Event not found');
//   }
  
//   // // שלב 2: בדיקת הרשאה
//   const { data: user, error: userError } = await supabase
//     .from('user_events').select('*')
//     .eq('event_id', id).eq('user_id', userId).eq('role', 'admin');
//   if (userError) throw new Error(userError.message);
//   if (!user|| user.length === 0) {
//     throw new Error('Permission denied: User is not registered for this event');
//   }
//   // if (event.createdBy.toString() !== userId) {
//   //   throw new Error('Permission denied: Only the organizer can update this event');
//   // }
//   // שלב 3: עדכון האירוע
//   const snakeCaseUpdates = mapKeys(updates, toSnake);
//   const { data, error } = await supabase
//     .from(tableName)
//     .update(snakeCaseUpdates)
//     .eq('id', id)
//     .select()
//     .single();
//   if (error) {
//     console.log(error);
    
//     throw new Error(error.message);
//   }
//   if (!data) throw new Error('Failed to update event');
//   return mapKeys<Event>(data, toCamel);
// }


// export async function getEventAttendees(eventId: string): Promise<Attendee[]> {
//   const { data, error } = await supabase
//     .from('user_events')
//     .select(`
//       users!inner(
//         name,
//         user_dietary_restriction(
//           dietary_restriction(name)
//         )
//       )
//     `)
//     .eq('event_id', eventId);
//   if (error) {
//     throw new Error(`Failed to fetch user names for event ${eventId}: ${error.message}`);
//   }
//   return (data || []).map((row: any) => ({
//     name: row.users.name,
//     dietaryRestrictions: row.users.user_dietary_restriction?.map(
//       (r: any) => r.dietary_restriction.name
//     ) || []
//   }));
// }

// //פונקציה להצטרפות לאירוע מסויים
// export async function handleJoinEvent(userId: string, token: string): Promise<{
//   status: number;
//   body: object;
// }> {
//   const SECRET = '9RlT$gJ2Wq3q!2pL5o7@vxLzD0eA6FR9v';
//   let decodedToken: any;
//   // שלב 1: פענוח הטוקן
//   try {
//     decodedToken = jwt.verify(token, SECRET);
//   } catch (error: any) {
//     if (error.name === 'TokenExpiredError') {
//       return { status: 410, body: { success: false, error: 'Link has expired' } };
//     }
//     return { status: 401, body: { success: false, error: 'Invalid or malformed token' } };
//   }
//   const { eventId, accessLevel } = decodedToken;
//   if (accessLevel === 'view_only') {
//     return { status: 403, body: { success: false, error: 'View-only access' } };
//   }
//   // שלב 2: בדיקה אם המשתמש כבר הצטרף
//   const { data: existing } = await supabase
//     .from('user_events')
//     .select('*')
//     .eq('user_id', userId)
//     .eq('event_id', eventId)
//     .maybeSingle();
//   if (existing) {
//     return { status: 409, body: { success: false, error: 'User already joined this event' } };
//   }
//   // שלב 3: בדיקת מקסימום משתתפים לאירוע
//   const { data: event, error: eventError } = await supabase
//     .from('events')
//     .select('expected_count')
//     .eq('id', eventId)
//     .maybeSingle();
//   if (eventError || !event) {
//     return { status: 404, body: { success: false, error: 'Event not found' } };
//   }
//   const maxParticipants = event.expected_count;




//   // שלב 4: ספירת המשתמשים שכבר רשומים לאירוע
//   const { count: currentCount, error: countError } = await supabase
//     .from('user_events')
//     .select('*', { count: 'exact', head: true })
//     .eq('event_id', eventId);
//   if (countError) {
//     return { status: 500, body: { success: false, error: 'Failed to count participants' } };

//   }
//   const newCount = (currentCount || 0) + 1;


//   // שלב 5: בדיקה אם יש מקום
//   if (newCount <= maxParticipants) {
//     // הכנסת המשתמש
//     const { data: inserted, error: insertError } = await supabase
//       .from('user_events')
//       .insert([{
//         user_id: userId,
//         event_id: eventId,
//         role: 'participant',
//         joined_at: new Date().toISOString(),
//       }])
//       .select()
//       .single();
//     console.log(insertError);

//     if (insertError) {
//       return { status: 500, body: { success: false, error: 'Failed to join event' } };
//     }
//     return { status: 201, body: { success: true, data: inserted } };
//   } else {
//     // אין מקום – הוספה לרשימת המתנה
//     const { data: waitRow, error: waitError } = await supabase
//       .from('waiting_list')
//       .insert([{
//         user_id: userId,
//         event_id: eventId,
//         created_at: new Date().toISOString()
//       }])
//       .select()
//       .single();
//     if (waitError) {
//       return { status: 500, body: { success: false, error: 'Failed to join waiting list' } };
//     }
//     return { status: 202, body: { success: true, message: 'Added to waiting list', data: waitRow } };
//   }
// }
// export async function getEventPreviewHtml(id: string): Promise<string> {
//   const { data: event, error } = await supabase
//     .from('events')
//     .select('id, title, description, thumbnail,linkevent')
//     .eq('id', id)
//     .single();

//   if (error || !event) {
//     throw new Error('אירוע לא נמצא');
//   }


//   const templatePath = path.join(__dirname, '../../event-template.html');

//   if (!fs.existsSync(templatePath)) {
//     throw new Error('קובץ התבנית לא נמצא: ' + templatePath);
//   }

//   const htmlTemplate = fs.readFileSync(templatePath, 'utf-8');

//   return htmlTemplate
//     .replace(/{{TITLE}}/g, event.title)
//     .replace(/{{DESCRIPTION}}/g, event.description)
//     .replace(/{{IMAGE}}/g, event.thumbnail)
//     .replace(/{{URL}}/g, event.linkevent)
//     .replace(/{{ID}}/g, event.id);
// }



// const JWT_SECRET = process.env.JWT_SECRET!;

// export async function createEventShareLink(
//   eventId: string,
//   createdBy: string,
//   accessLevel: string
// ): Promise<string> {
//   // שלב 1: שולף את תאריך האירוע ממסד הנתונים
//   const { data: event, error: eventError } = await supabase
//     .from('events')
//     .select('datetime')
//     .eq('id', eventId)
//     .single();

//   if (eventError || !event) {
//     throw new Error('Failed to fetch event datetime');
//   }

//   const expiresAt = new Date(event.datetime);

//   // ש  מייצר טוקן JWT עם פקיעת תוקף
//   const token = jwt.sign(
//     {
//       eventId,
//       createdBy,
//       accessLevel,
//     },
//     JWT_SECRET,
//     { expiresIn: Math.floor((expiresAt.getTime() - Date.now()) / 1000) } // שניות
//   );

//   //  שומר במסד הנתונים
//   const { error: insertError } = await supabase
//     .from('share_link')
//     .insert([
//       {
//         event_id: eventId,
//         token: token,
//         expiration_date: expiresAt.toISOString(),
//         access_level: accessLevel,
//         usage_count: 0,
//         created_by: createdBy,
//       },
//     ]);

//   if (insertError) {
//     console.error('Insert error full details:', insertError);
//     throw new Error(`Failed to save share link: ${insertError.message || JSON.stringify(insertError)}`);
//   }

//   const link = `https://eventix.app/join?token=${token}`;
//   const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(link)}`;
//   return whatsappUrl;
// }

import { Attendee, Event } from '@eventix/shared/src/types';
import { columnMappings, mapKeys } from './column.mapper';
import { supabase } from './database.service';
import fs from 'fs';
import path from 'path';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();
console.log('JWT_SECRET =', process.env.JWT_SECRET);
import { send } from 'process';
import { sendMail } from './email.Service';

// טבלת האירועים
const tableName = 'events';
//טבלת הקישורים
const shareLinksTableName = 'share_link';
const { toCamel, toSnake } = columnMappings.events;
const { toCamel: shareLinkToCamel, toSnake: shareLinkToSnake } = columnMappings.shareLinks;

//גיטי צריכה לעשות את זה
export async function getAllEvents(page = 1, limit = 5): Promise<{
  data: Event[];
  totalItems: number;
  totalPages: number;
}> {
  const from = (page - 1) * limit;
  const to = from + limit - 1;

  // שליפת האירועים של הדף הנוכחי
  const { data, error, count } = await supabase
    .from(tableName)
    .select('*', { count: 'exact' }) // נדרש לקבל גם את הספירה הכוללת
    .order('datetime', { ascending: true })
    .range(from, to);

  if (error) {
    throw new Error(error.message);
  }

  const mapped = (data || []).map(row => mapKeys<Event>(row, toCamel as unknown as Record<string, keyof Event>));
  const totalItems = count || 0;
  const totalPages = Math.ceil(totalItems / limit);
  return {
    data: mapped,
    totalItems,
    totalPages,
  };
}

export async  function getEventById(id: string): Promise<Event | null> {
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

  return mapKeys<Event>(data, toCamel as unknown as Record<string, keyof Event>);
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

  return mapKeys<Event>(data, toCamel as unknown as Record<string, keyof Event>);
}

export async function getParticipantOfEvent(id: string): Promise<Object[] | undefined> {

  // שליפת כל רשומות user_event עם ה־eventId
  const { data: userEvents, error: error } = await supabase
    .from('user_events')
    .select('user_id')
    .eq('event_id', id);

  if (error) throw new Error(error.message);
  if (!userEvents || userEvents.length === 0) return [];

  const userIds = userEvents.map(ue => ue.user_id);

  const { data: users, error: userError } = await supabase
    .from('users')
    .select('id, name')
    .in('id', userIds);

  if (userError) throw new Error(userError.message);

  const { data: Userrequirements, error: reqUserError } = await supabase
    .from('user_dietary_restriction')
    .select('user_id, dietary_restrictionId')
    .in('user_id', userIds);

  if (reqUserError) throw new Error(reqUserError.message);

  const UserrequirementsId = Userrequirements.map(ue => ue.dietary_restrictionId);

  const { data: requirement, error: reqError } = await supabase
    .from('dietary_restriction')
    .select('id,name, description')
    .in('id', UserrequirementsId);

  if (reqError) throw new Error(reqError.message);

  const result = users.map(user => {
    const userRequirement = Userrequirements.filter(ur => ur.user_id === user.id);

    const requirementDetails = userRequirement.map(ur => {
      const req = requirement.find(r => r.id === ur.dietary_restrictionId);
      return {
        requirementName: req?.name || 'אין דרישה',
        requirementDescription: req?.description || 'אין תיאור של דרישה',
      };
    });
    return {
      userId: user.id,
      userName: user.name,
      requirements: requirementDetails
    };
  });

  return result;
}
  export async function deleteEvent(id: string, userId: string): Promise<void> {
  // שלב 1: שליפת האירוע
  const event = await getEventById(id);
  if (!event) {
    throw new Error('Event not found');
  }
  // שלב 2: בדיקת הרשאה
  //   const { data: user, error: userError } = await supabase
  //   .from('user_events').select('user_id')
  //   .eq('event_id', id).eq('user_id', userId).eq('role', 'admin');
  //   console.log("user:"+user+"-----------------------------"+"userError:"+userError);
  // // console.log("user:"+user+"-----------------------------"+"userError:"+userError);
  // if (userError) {
  //    console.log("-------------------4444"+user+"123456");
  //   throw new Error(userError.message);
  // }
  // if (!user || user.length === 0) {
  //   console.log("-------------------------"+user+"123456");
  //   throw new Error('Permission denied: User is not registered for this event'+user);
  // }
  if (event.createdBy.toString() !== userId) {
    throw new Error('Permission denied: Only the organizer can delete this event');
  }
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
  if (sharedLinkError) throw new Error(sharedLinkError.message + 'shared_link' + id);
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
// public async  updateEvent(id: string, updates: Partial<Event>, userId: string): Promise<Event> {
//   // שלב 1: שליפת האירוע
//   const event = await this.getEventById(id);
//   if (!event) {
//     throw new Error('Event not found');
//   }
//   // // שלב 2: בדיקת הרשאה
//   const { data: user, error: userError } = await supabase
//     .from('user_events').select('*')
//     .eq('event_id', id).eq('user_id', userId).eq('role', 'admin');
//   if (userError) throw new Error(userError.message);
//   if (!user) {
//     throw new Error('Permission denied: User is not registered for this event');
//   }
//   // if (event.createdBy.toString() !== userId) {
//   //   throw new Error('Permission denied: Only the organizer can update this event');
//   // }
//   // שלב 3: עדכון האירוע
//   const snakeCaseUpdates = mapKeys(updates, toSnake);
//   const { data, error } = await supabase
//     .from(tableName)
//     .update(snakeCaseUpdates)
//     .eq('id', id)
//     .select()
//     .single();
//   if (error) {
//     console.log(error);
//     throw new Error(error.message);
//   }
//   if (!data) throw new Error('Failed to update event');
//   return mapKeys<Event>(data, toCamel);
// }
export async function updateEvent(id: string, updatedFields: Partial<Event>): Promise<Event> {
  const snakeFields = mapKeys(updatedFields, toSnake);
  const { data, error } = await supabase
    .from(tableName)
    .update(snakeFields)
    .eq('id', id)
    .select()
    .single();
  if (error || !data) throw new Error(error?.message || 'Failed to update event');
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
const JWT_SECRET = process.env.JWT_SECRET!;

//פונקציה להצטרפות לאירוע מסויים
export async function handleJoinEvent(userId: string, token: string): Promise<{
  status: number;
  body: object;
}> {
 
  let decodedToken: any;
  // שלב 1: פענוח הטוקן
  try {
    decodedToken = jwt.verify(token, JWT_SECRET);
  } catch (error: any) {
    if (error.name === 'TokenExpiredError') {
      return { status: 410, body: { success: false, error: 'Link has expired' } };
    }
    return { status: 401, body: { success: false, error: 'Invalid or malformed token' } };
  }
  const { eventId, accessLevel } = decodedToken;
  if (accessLevel === 'view_only') {
    return { status: 403, body: { success: false, error: 'View-only access' } };
  }
  // שלב 2: בדיקה אם המשתמש כבר הצטרף
  const { data: existing } = await supabase
    .from('user_events')
    .select('*')
    .eq('user_id', userId)
    .eq('event_id', eventId)
    .maybeSingle();
  if (existing) {
    return { status: 409, body: { success: false, error: 'User already joined this event' } };
  }
  // שלב 3: בדיקת מקסימום משתתפים לאירוע
  const { data: event, error: eventError } = await supabase
    .from('events')
    .select('expected_count')
    .eq('id', eventId)
    .maybeSingle();
  if (eventError || !event) {
    return { status: 404, body: { success: false, error: 'Event not found' } };
  }
  const maxParticipants = event.expected_count;


  // שלב 4: ספירת המשתמשים שכבר רשומים לאירוע
  const { count: currentCount, error: countError } = await supabase
    .from('user_events')
    .select('*', { count: 'exact', head: true })
    .eq('event_id', eventId);
  if (countError) {
    return { status: 500, body: { success: false, error: 'Failed to count participants' } };

  }
  const newCount = (currentCount || 0) + 1;

  // שלב 5: בדיקה אם יש מקום
  if (newCount <= maxParticipants) {
    // הכנסת המשתמש
    const { data: inserted, error: insertError } = await supabase
      .from('user_events')
      .insert([{
        user_id: userId,
        event_id: eventId,
        role: 'participant',
        joined_at: new Date().toISOString(),
      }])
      .select()
      .single();
    console.log(insertError);
    if (insertError) {
      return { status: 500, body: { success: false, error: 'Failed to join event' } };
    }
    return { status: 201, body: { success: true, data: inserted } };
  } else {
    // אין מקום – הוספה לרשימת המתנה
    const { data: waitRow, error: waitError } = await supabase
      .from('waiting_list')
      .insert([{
        user_id: userId,
        event_id: eventId,
        created_at: new Date().toISOString()
      }])
      .select()
      .single();
    if (waitError) {
      return { status: 500, body: { success: false, error: 'Failed to join waiting list' } };
    }
    return { status: 202, body: { success: true, message: 'Added to waiting list', data: waitRow } };
  }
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



