import { columnMappings, mapKeys } from './column.mapper';
import { supabase } from './database.service';
import { getEventAttendees, getEventById } from './events.service';
import { Attendee, Event } from '@eventix/shared';

// טבלת קישורים
const tableName = 'share_link';

type PublicEvent = Pick<Event, 'id' | 'title' | 'datetime' | 'location' | 'mealType'>;
//הצלחה כשהמשתמש מחובר
// type ShareLinkSuccessResult = {
//   event: Event;
//   accessLevel: string;
// };
// אירוע מלא למשתמש מחובר
export type ShareLinkFullEvent = {
  event: Event & {
    participants: Attendee[];
  };
  accessLevel: string;
  isAuthenticated: true;
};
// הצלחה כשהמשתמש לא מחובר
type ShareLinkNotAuthenticatedSuccess = {
  event: PublicEvent;
  accessLevel: string;
  isAuthenticated: false;
};

//אם חוזרת שגיאה
type ShareLinkErrorResult = {
  error: string;
  status: number;
};

export async function getEventByShareToken(
  token: string,
  userId?: string
): Promise<ShareLinkFullEvent | ShareLinkErrorResult | ShareLinkNotAuthenticatedSuccess> {
  
  // שלב 1: שליפת הקישור לפי הטוקן
  const { data: links, error } = await supabase
    .from(tableName)
    .select('*')
    .eq('token', token);

  if (error) {
    return { error: 'Database error while fetching share link', status: 500 };
  }

  const link = links?.[0];
  if (!link) {
    return { error: 'Share link not found', status: 404 };
  }

  // שלב 2: בדיקה אם הקישור פג תוקף
  const now = new Date();
  if (link.expiration_date && new Date(link.expiration_date) < now) {
    return { error: 'Share link expired', status: 404 };
  }

  // שלב 3: שליפת האירוע עצמו
  const event = await getEventById(link.event_id);
  if (!event) {
    return { error: 'Event not found', status: 404 };
  }
  //  // שלב 4: מיפוי הנתונים מה-DB למבנה PublicEvent (רק השדות הדרושים)
  // const fullMappedEvent = mapKeys<Event>(event, columnMappings.events.toCamel);
  // const mappedEvent: PublicEvent = {
  //   id: fullMappedEvent.id,
  //   title: fullMappedEvent.title,
  //   datetime: fullMappedEvent.datetime,
  //   location: fullMappedEvent.location,
  //   mealType: fullMappedEvent.mealType,
  // };
  // // שלב 5: החזרת התוצאה
 
  // return {
  //   event: mappedEvent,
  //   accessLevel: link.access_level,
  // };

   // שלב 4: משתמש מחובר?
  const isAuthenticated = !!userId;

  if (isAuthenticated) {
    //const fullEvent = await getEventAttendees(link.event_id);
    const participants = await getEventAttendees(link.event_id);
     return {
     event: {
      ...event,
      participants,
    },
    accessLevel: link.access_level,
    isAuthenticated: true,
  };
  } else {
    const fullMappedEvent = mapKeys<Event>(event, columnMappings.events.toCamel);
    const mappedEvent: PublicEvent = {
      id: fullMappedEvent.id,
      title: fullMappedEvent.title,
      datetime: fullMappedEvent.datetime,
      location: fullMappedEvent.location,
      mealType: fullMappedEvent.mealType,
    };

    return {
      event: mappedEvent,
      accessLevel: link.access_level,
      isAuthenticated: false,
    };
  }
}
//  // הצלחה
//   return {
//     event: {
//     id: event.id,
//     title: event.title,
//     datetime: event.datetime,
//     location: event.location,
//     mealType: event.mealType,
//   },
//    accessLevel: link.access_level,
//   };

