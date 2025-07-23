import { deleteRequest, getRequest, putRequest, postRequest} from './apiServices';
import { ShabbatDataForFrontend } from '@eventix/shared';


// פונקציה שמביאה את הנתונים
export const getShabbatList = async (): Promise<ShabbatDataForFrontend[]> => { 
return await getRequest<ShabbatDataForFrontend[]>('/shabbat?limit=4&offset=0');};




export const savePlan = async (
  date: string,
  locationId: string | null,
  status: "going" | "maybe" | "away"
): Promise<{ success: boolean; message?: string; data?: any }> => {
  const endpoint = '/shabbat/plan'; // או '/plan' - תלוי בהגדרת backend
  console.log("POST to endpoint:", endpoint);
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
