import { SharedLocationConnection } from '@eventix/shared/src';
import { deleteRequest, getRequest, postRequest } from './apiServices';
import { ShabbatDataForFrontend } from '@eventix/shared'



export const getLocationShares = async (): Promise<SharedLocationConnection[]> => {
  const response = await getRequest<{ success: boolean; data: SharedLocationConnection[] }>('/shabbat/location-shares');
  console.log(':satellite_antenna: API raw response (in getLocationShares):', response);
  return response.data;
};

// מוחק חיבור מסויים לפי account_b_id
export const deleteLocationShare = async (accountBId: string): Promise<void> => {
  await deleteRequest(`/shabbat/location-shares/${accountBId}`);
};
// פונקציה שמביאה את הנתונים
// export const getShabbatList = async (): Promise<ShabbatDataForFrontend[]> => {
//   return await getRequest<ShabbatDataForFrontend[]>('/shabbat?limit=4&offset=0');
// };

export const savePlan = async (
  date: string,
  locationId: string | null,
  status: "going" | "maybe" | "away"
): Promise<{ success: boolean; message?: string; data?: any }> => {
  const endpoint = '/shabbat/plan';

  try {
    const response = await postRequest('/shabbat/plan', {
      date,
      locationId,
      status,
    });

    return response as { success: boolean; message?: string; data?: any };
  } catch (error: any) {
    console.error("שגיאה בשמירת התוכנית:", error);
    return {
      success: false,
      message: error.message || "שגיאה בשמירה",
    };
  }
};


export const getShabbatList = async (
  userId: string,
  offset: number = 4, // ערך ברירת מחדל
  limit: number = 0 // ערך ברירת מחדל
): Promise<ShabbatDataForFrontend[]> => {
  return await getRequest<ShabbatDataForFrontend[]>(`/shabbat?limit=${limit}&offset=${offset}&userId=${userId}`);
};

