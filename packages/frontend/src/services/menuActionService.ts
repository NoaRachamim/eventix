import { getRequest, postRequest } from './apiServices';
import { MenuAction } from '@eventix/shared';
import { AssignedMenuItem } from '@eventix/shared/src'; // או הנתיב הרלוונטי שלך

interface AssignedMenuResponse {
  success: boolean;
  eventName?: string;
  assignedMenuItems: AssignedMenuItem[];
  error?: string;
}


export const fetchAssignedMenuItems = async (eventId?: string): Promise<AssignedMenuResponse> => {
  const response = await getRequest<AssignedMenuResponse>(`/menu-actions/event-menu/${eventId}`);

  if (response.success) {
    return response;
  } else {
    throw new Error(response.error || 'Failed to fetch assigned menu items');
  }
};
export const getMenuActionsByEventId = async (eventId?: string): Promise<AssignedMenuResponse> => {
  try {
    const response = await getRequest<AssignedMenuResponse>(`/menu-actions/event-menu/${eventId}`);

    if (response.success) {
      return response;
    } else {
      // יש תגובה מהשרת אבל היא לא מוצלחת
      throw new Error(response.error || 'השרת החזיר תשובה לא תקינה');
    }

  } catch (err: any) {
    // שגיאת תקשורת או חריג לא צפוי
    const message = err?.message || 'שגיאה לא ידועה בעת קבלת הנתונים';
    throw new Error(`קריאה נכשלה: ${message}`);
  }
};



export const sendMenuAction = async (menuAction: MenuAction, userId?: string) => {
  return await postRequest('/menu-actions', { menuAction, userId });
};
