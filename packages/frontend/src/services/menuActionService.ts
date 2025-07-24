import { AssignedMenuItem,MenuAction,MenuActionData} from '@eventix/shared'; 
import { getRequest ,postRequest} from './apiServices';
interface MenuActionResponse {
  success: boolean;
  data?: string;
  error?: string;
}

export const addMenuAction = async (menuAction: MenuAction): Promise<boolean> => {
  try {
    const addedMenuAction = await postRequest<MenuActionResponse>('/menu-actions', { menuAction });
    return addedMenuAction.success;
  }
  catch (err: any) {
    console.log(err);
    throw new Error(err.response.data.error || 'Failed to add menu action');
  }
}
interface AssignedMenuResponse {
  success: boolean;
  eventName?: string;
  assignedMenuItems: AssignedMenuItem[];
  error?: string;
}
// interface AssignedMenuActionResponse {
//   success: boolean;
//   eventName?: string;
//   assignedMenuItems: MenuActionData[];
//   error?: string;
// }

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

interface MenuActionsResponse {
  success:boolean;
  data: MenuAction[];
}
export const fetchMenuActionsByUserId = async (eventId: string,userId:string): Promise<MenuAction[]> => {
  try {
    console.log(eventId);
    const response = await getRequest<MenuActionsResponse>(`/menu-actions/getMenuActionsByUserId/${eventId}/${userId}`);
    return response.data;
  }
  catch (err) {
    console.log(err);
    throw new Error(err instanceof Error ? err.message : "failed to fetch menu action by event");
  }
}

