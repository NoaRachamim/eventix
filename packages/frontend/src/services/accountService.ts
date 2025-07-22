import e from 'express';
import { getRequest, putRequest } from './apiServices';
import { Location } from '@eventix/shared/src'; // או הנתיב המתאים אצלך

export const getLocationsByUserId = async (): Promise<Location[]> => {
  return await getRequest<Location[]>(`/locations`);
};
export const getCurrentUserAccountId = async (userId: string): Promise<string | null> => {
  try {
    const response = await getRequest<{ accountName: string }>(`/locations/${userId}`);
    console.log("first:", response);

    return response ? response.accountName : null;
  } catch (error) {
    console.error('Error fetching account ID:', error);
    return null;
  }
};
export const getLocationByLocationId = async (locationId: string): Promise<Location | null> => {
  try {
    const response = await getRequest<{ locationName: Location }>(`/Locations/Location/${locationId}`);
    console.log("second", response);

    return response?.locationName ?? null;
  } catch (error) {
    console.error('Error fetching location by ID:', error);
    return null;
  }
};
export const putLocation = async (
  accountAId: string,
  locationAId: string,
  accountBId: string,
  locationBId: string
): Promise<void> => {
  try {
    await putRequest(`/locations/putLocation`, {
      account_a_id: accountAId,
      locationAId: locationAId,
      account_b_id: accountBId,
      locationBId: locationBId
    });
  } catch (error) {
    console.error('Error putting location:', error);
    throw error;
  }
}
