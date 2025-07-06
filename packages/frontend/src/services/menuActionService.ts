import { MenuAction } from "@eventix/shared";
import { postRequest } from "./apiServices";
import { AssignedMenuItem} from '@eventix/shared/src'; // או הנתיב הרלוונטי שלך
import { getRequest } from './apiServices';


interface MenuActionResponse {
  success: boolean,
    data?: string;
    error?: string;
}

export const addMenuAction = async (menuAction: MenuAction): Promise<boolean> => {
  const addedMenuAction = await postRequest<MenuActionResponse>('/menu-actions', { menuAction });
  if (addedMenuAction.success) {
    return addedMenuAction.success;
  }
  else {
    throw new Error(addedMenuAction.error || 'Failed to add category');
  }
}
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
export const sendMenuAction = async (menuAction: MenuAction, userId?: string) => {
  return await postRequest('/menu-actions', { menuAction, userId });
};
