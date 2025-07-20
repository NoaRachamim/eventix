import { getRequest, postRequest } from './apiServices'; // assuming getRequest is defined somewhere else

type ActiveUsers = {
  [appName: string]: number;
};

export const fetchMonthlyActiveUsersByApp = async (): Promise<ActiveUsers> => {
  try {
    // קריאה ל-API
    const response = await getRequest<ActiveUsers>('user-activity/monthly-active-users-by-app');
    // const data = response.data;
    console.log("fetchMonthlyActiveUsersByApp -> response: ", response);
    return response;
  } catch (error: any) {
    console.error('Error fetching data:', error);
    throw new Error(error.message || 'An error occurred while fetching data');
  }
};

export const fetchAddUserActivity = async (app_name: string): Promise<boolean> => {  
  return await postRequest<boolean>('user-activity/add', { app_name });
};