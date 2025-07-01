import { AssignedMenuItem} from '@eventix/shared/src';
import { MenuActionData } from '@eventix/shared';
import { getRequest } from './apiServices';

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
export const fetchAssignedMenuActions = async (eventId?: string): Promise<AssignedMenuActionResponse> => {
  const response = await getRequest<AssignedMenuActionResponse>(`/menu-actions/event-menu/${eventId}`);

  if (response.success) {
    return response;
  } else {
    throw new Error(response.error || 'Failed to fetch assigned menu items');
  }
};
