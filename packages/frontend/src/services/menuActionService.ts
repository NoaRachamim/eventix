import { AssignedMenuItem,MenuAction,MenuActionData} from '@eventix/shared/src'; 
import { getRequest ,postRequest} from './apiServices';
import { error } from 'console';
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
    throw new Error(err instanceof Error? err.message : err.response.data.error);
  }
}

interface AssignedMenuResponse {
  success: boolean;
  eventName?: string;
  assignedMenuItems: AssignedMenuItem[];
  error?: string;
}
interface AssignedMenuActionResponse {
  success: boolean;
  eventName?: string;
  assignedMenuItems: MenuActionData[];
  error?: string;
}

export const menuActionService = {
  sendAction: async (action: MenuAction) => {
    const resp = await postRequest<MenuActionResponse>('/menu-actions', { menuAction: action });
    return resp;  // מחזיר את כל התגובה, ניתן להתאים לפי הצורך
  }
}

export const fetchAssignedMenuItems = async (eventId?: string): Promise<AssignedMenuResponse> => {
  const response = await getRequest<AssignedMenuResponse>(`/menu-actions/event-menu/${eventId}`);

  if (response.success) {
    return response;
  } else {
    throw new Error(response.error || 'Failed to fetch assigned menu items');
  }
};
// export const sendMenuAction = async (menuAction: MenuAction, userId?: string) => {
//   return await postRequest('/menu-actions', { menuAction, userId });
// };
export const sendMenuAction = async (menuAction: MenuAction, userId?: string) => {
  const response = await postRequest('/menu-actions', { menuAction, userId });

  if (response && (response as any).success && (response as any).newItem) {
    
    return (response as any).newItem; // גישה דינאמית בלי צורך ב־interface
  } else {
    throw new Error((response as any)?.error || 'שגיאה בשליחת הפעולה');
  }
};




