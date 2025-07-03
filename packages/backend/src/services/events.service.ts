import { columnMappings,mapKeys } from './column.mapper';
import { supabase } from './database.service';
import { Event  } from '@eventix/shared/src';
const tableName = 'events';
const { toCamel, toSnake } = columnMappings.events;


//גיטי צריכה לעשותא ת זה
export async  function getAllEvents(page = 1, limit = 5): Promise<{
  data: Event[];
  totalItems: number;
  totalPages: number;
}> {
  const from = (page - 1) * limit;
  const to = from + limit - 1;

    const { data, error, count } = await supabase
      .from(tableName)
      .select('*', { count: 'exact' })
      .order('datetime', { ascending: true })
      .range(from, to);

    if (error) throw new Error(error.message);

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
    const { data: user, error: userError } = await supabase
    .from('user_events').select('user_id')
    .eq('event_id', id).eq('user_id', userId).eq('role', 'admin');
    console.log("user:"+user+"-----------------------------"+"userError:"+userError);
  // console.log("user:"+user+"-----------------------------"+"userError:"+userError);
    
  if (userError) {
     console.log("-------------------4444"+user+"123456");
    throw new Error(userError.message);
  }
  if (!user || user.length === 0) {
    console.log("-------------------------"+user+"123456");
    
    throw new Error('Permission denied: User is not registered for this event'+user);
  }
  // if (event.createdBy.toString() !== userId) {
  //   throw new Error('Permission denied: Only the organizer can delete this event');
  // }

  // // שלב 3: שליפת כל המשתתפים לפני מחיקה
  // const { data: participants, error: participantsError } = await supabase
  //   .from('user_events')
  //   .select('user_id, users(email)')
  //   .eq('event_id', id);
  // if (participantsError) throw new Error(participantsError.message);

  // // שלב 4: מחיקת user_events
  // const { error: userEventsError } = await supabase
  //   .from('user_events')
  //   .delete()
  //   .eq('event_id', id);
  // if (userEventsError) throw new Error(userEventsError.message);

  // // שלב 5: מחיקת menuaction
  // const { error: menuActionError } = await supabase
  //   .from('menuaction')
  //   .delete()
  //   .eq('eventid', id);
  // if (menuActionError) throw new Error(menuActionError.message);

  // // שלב 6: מחיקת shared_link
  // const { error: sharedLinkError } = await supabase
  //   .from('share_link')
  //   .delete()
  //   .eq('event_id', id);
  // if (sharedLinkError) throw new Error(sharedLinkError.message+'shared_link'+id);

  // // שלב 7: מחיקת האירוע עצמו
  // const { error } = await supabase
  //   .from(tableName)
  //   .delete()
  //   .eq('id', id);
  // if (error) {
  //   throw new Error(error.message);
  // }

  // // שלב 8: שליחת עדכון במייל לכל המשתתפים
  // const emails = participants
  //   ?.map((p: any) => p.users?.email)
  //   .filter((email: string | undefined) => !!email);

  // if (emails && emails.length > 0) {
  //   // await sendEventDeletedEmail(event, emails);
  // }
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

