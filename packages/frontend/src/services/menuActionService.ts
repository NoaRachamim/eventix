import { AssignedMenuItem } from '@eventix/shared/src'; // או הנתיב הרלוונטי שלך
import { getRequest } from './apiServices';

interface AssignedMenuResponse {
  success: boolean;
  assignedMenuItems: AssignedMenuItem[];
  error?: string;
}

export const fetchAssignedMenuItems = async (eventId?: string): Promise<AssignedMenuItem[]> => {
  const response = await getRequest<AssignedMenuResponse>(`/menu-actions/event/${eventId}`);

  if (response.success && Array.isArray(response.assignedMenuItems)) {
    return response.assignedMenuItems;
  } else {
    throw new Error(response.error || 'Failed to fetch assigned menu items');
  }
};
