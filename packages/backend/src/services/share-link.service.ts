import { supabase } from './database.service';
import { getEventById } from './events.service';
import { Event } from '@eventix/shared';

// טבלת קישורים
const tableName = 'share_link';

type PublicEvent = Pick<Event, 'id' | 'title' | 'datetime' | 'location' | 'mealType'>;

type ShareLinkSuccessResult = {
  event: PublicEvent;
  accessLevel: string;
};

type ShareLinkErrorResult = {
  error: string;
  status: number;
};

export async function getEventByShareToken(
  token: string
): Promise<ShareLinkSuccessResult | ShareLinkErrorResult> {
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
    return { error: 'Share link expired', status: 403 };
  }

  // שלב 3: שליפת האירוע עצמו
  const event = await getEventById(link.event_id);
  if (!event) {
    return { error: 'Event not found', status: 404 };
  }

 // הצלחה
  return {
    event: {
    id: event.id,
    title: event.title,
    datetime: event.datetime,
    location: event.location,
    mealType: event.mealType,
  },
   accessLevel: link.access_level,
  };
}
