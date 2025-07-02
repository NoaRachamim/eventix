import { log } from 'console';
import { columnMappings, mapKeys } from './column.mapper';
import { supabase } from './database.service';
import { Event } from '@eventix/shared';
import jwt from 'jsonwebtoken';
import { Attendee } from '@eventix/shared/src';

// טבלת האירועים
const tableName = 'events';
//טבלת הקישורים
const shareLinksTableName = 'share_link';

const { toCamel, toSnake } = columnMappings.events;
const { toCamel: shareLinkToCamel, toSnake: shareLinkToSnake } = columnMappings.shareLinks;


//גיטי צריכה לעשותא ת זה
export async  function getAllEvents(page = 1, limit = 5): Promise<{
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
    data: mapped ,
    totalItems,
    totalPages,
  };
}
  // public async getAllEvents( page = 1, limit = 10): Promise<Event[]> {
  //   const { data, error } = await supabase
  //     .from(tableName)
  //     .select('*')
  //     .order('datetime', { ascending: true });

  //   if (error) {
  //     throw new Error(error.message);
  //   }

  //   if (!data) return [];

  //   return data.map(row => mapKeys<Event>(row, toCamel));
  // }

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


//   return mapKeys<Event>(data, toCamel);
// }


//פונקציה להצטרפות לאירוע מסויים
export async function handleJoinEvent(userId: string, token: string): Promise<{
  status: number;
  body: object;
}> {
  const SECRET = '9RlT$gJ2Wq3q!2pL5o7@vxLzD0eA6FR9v';
  let decodedToken: any;

  // שלב 1: פענוח הטוקן
  try {
    decodedToken = jwt.verify(token, SECRET);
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
    .select('expected_count') // ודא שזה השם הנכון של העמודה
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
  export async function getParticipantOfEvent(id: string): Promise<Object[] | undefined> {

    // שליפת כל רשומות user_event עם ה־eventId
    const { data: userEvents, error: error } = await supabase
      .from('user_events')
      .select('user_id')
      .eq('event_id', id)

    if (error) throw new Error(error.message);
    if (!userEvents || userEvents.length === 0) return [];

    // אוסף של userIds
    const userIds = userEvents.map(ue => ue.user_id);
    console.log("userIds", userIds)

    // שליפת פרטי המשתמשים כולל שם
    const { data: users, error: userError } = await supabase
      .from('users')
      .select('id, name')
      .in('id', userIds);

    if (userError) throw new Error(userError.message);
    // אוסף של שמות המשתמשים
    const userNames = users.map(ue => ue.name);
    console.log("userName", userNames)
    // שליפת מטבלת  דרישות למשתמש
    const { data: Userrequirements, error: reqUserError } = await supabase
      .from('user_dietary_restriction')
      .select('user_id, dietary_restrictionId')
      .in('user_id', userIds);

    if (reqUserError) throw new Error(reqUserError.message);

    // אוסף של אידי של דרישות  המשתמשים
    const UserrequirementsId = Userrequirements.map(ue => ue.dietary_restrictionId);
    console.log("userRequirementId", UserrequirementsId)
    // שליפת שם דרישה של כל משתמש
    const { data: requirement, error: reqError } = await supabase
      .from('dietary_restriction')
      .select('id,name, description')
      .in('id', UserrequirementsId);

    if (reqError) throw new Error(reqError.message);

    // אוסף של שמות של דרישות  המשתמשים
    const UserrequirementsName = requirement.map(ue => ue.name);

    // אוסף של תיאור של דרישות  המשתמשים
    const UserrequirementsDescription = requirement.map(ue => ue.description);

    //  בניית מערך מאוחד עם אידי של המשתמש  שם המשתמש שם הדרישה והתיאור שלה
    const result = users.map(user => {
      const userRequirement = Userrequirements.filter(
        ur => ur.user_id === user.id
      );


   // שליפת פרטי הדרישות מתוך טבלת הדרישות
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
        requirements:requirementDetails
       
      };
    });
    return result;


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


