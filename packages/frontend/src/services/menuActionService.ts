import { AssignedMenuItem,MenuAction,MenuActionData} from '@eventix/shared/src'; // או הנתיב הרלוונטי שלך
import { getRequest ,postRequest} from './apiServices';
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
