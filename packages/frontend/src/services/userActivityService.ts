import { getRequest } from "./apiServices";

export const fetchMonthlyActiveUsersByApp = async (): Promise<any> => {
  try {
    // השתמש ב-getRequest לקריאה ל-API
    const response = await getRequest('user-activity/monthly-active-users-by-app');
    return response;  // מחזיר את הנתונים שהתקבלו מה-API
  } catch (error: any) {
    throw new Error(error.message || 'An error occurred while fetching data');
  }
};