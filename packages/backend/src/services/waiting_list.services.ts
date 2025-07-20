//waiting_list.services
import { supabase } from './database.service';

export async function getUserById(userId: string) {
  const { data, error } = await supabase
    .from('users')
    .select('email,name')
    .eq('id', userId)
    .single();

  if (error) throw new Error(error.message);
  return data;
}
// שליפת הראשון ברשימת המתנה לאירוע מסוים
export async function getFirstFromWaitingList(eventId: string) {
  const { data, error } = await supabase
    .from('waiting_list')
    .select('*')
    .eq('event_id', eventId)
    .order('created_at', { ascending: true })
    .limit(1);

  if (error) throw new Error(error.message);
  return data && data.length > 0 ? data[0] : null;
}

// הסרת משתמש מרשימת המתנה
export async function removeFromWaitingList(id: string) {
  const { error } = await supabase
    .from('waiting_list')
    .delete()
    .eq('id', id);

  if (error) throw new Error(error.message);
}
// זימון פונקציה להוספת משתמש לאירוע (לא ממומש כאן)
export async function addUserToEvent(eventId: string, userId: string) {
  // כאן רק זימון לפונקציה קיימת (לא ממומש)
   //await addUserToEventService(eventId, userId);
}