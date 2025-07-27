//  import axios, { AxiosInstance } from 'axios';
// import Cookies from 'js-cookie';
// apiService.interceptors.request.use(
//   (config) => {
//     const token = Cookies.get('token'); // לקרוא מה-cookie
//     if (token) {
//       config.headers['Authorization'] = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error) => Promise.reject(error)
// );
// apiService.interceptors.response.use(
//   (response) => response,
//   (error) => {
//     if (error.response) {
//       console.error('Server Error:', error.response.data.message || error.response.statusText);
//     } else if (error.request) {
//       console.error('No response received:', error.request);
//     } else {
//       console.error('Error setting up request:', error.message);
//     }
//     return Promise.reject(error);
//   }
// );
// export const getRequest = async <T>(endpoint: string): Promise<T> => {
//   const response = await apiService.get<T>(endpoint);
//   return response.data;
// };
// export const postRequest = async <T>(endpoint: string, data: any): Promise<T> => {
//   const response = await apiService.post<T>(endpoint, data);
//   return response.data;
// };
// export const putRequest = async <T>(endpoint: string, data: any): Promise<T> => {
//   const response = await apiService.put<T>(endpoint, data);
//   return response.data;
// };
// export const deleteRequest = async <T>(endpoint: string): Promise<T> => {
//   const response = await apiService.delete<T>(endpoint);
//   return response.data;
// };
// export const checkHealth = async () => {
//   const response = await apiService.get('/health');
//   return response.data;
// };
import axios from 'axios';
// import AxiosInstance } from 'axios';
// import Cookies from 'js-cookie';
import { MenuAction } from '@eventix/shared';
// import { promises } from 'dns';
const backendUrl = process.env.REACT_APP_BACKEND_URL;
const BASE_URL =  `${backendUrl}/api/`;
interface CheckPermissionResponse {
  success: boolean;
  canEdit: boolean;
}
interface menuActresponse{
    status: number;
    body: {
      success: boolean;
      error?: string;
      data?: any;
    }
}
// Create a pre-configured Axios instance for API communication
export const apiService  = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});
//בקשת טוקן מה־cookie והוספה לכותרת
// apiService.interceptors.request.use(
//   (config:any) => {
//     const token = Cookies.get('token');
//     if (token) {
//       config.headers['Authorization'] = `Bearer ${token}`;
//     }
//     return config;
//   },
//   (error:any) => Promise.reject(error)
// );
//טיפו בתשובות שגיאה
//Handle global response errors
apiService.interceptors.response.use(
  (response:any) => response,
  (error:any) => {
    if (error.response) {
      console.error('Server Error:', error.response.data.message || error.response.statusText);
    } else if (error.request) {
      console.error('No response received:', error.request);
    } else {
      console.error('Error setting up request:', error.message);
    }
    return Promise.reject(error);
  }
);
// Basic GET request wrapper
export const getRequest = async <T>(endpoint: string): Promise<T> => {
  const response = await apiService.get<T>(endpoint);
  return response.data;
};
// Basic POST request wrapper
export const postRequest = async <T>(endpoint: string, data: any): Promise<T> => {
  console.log("POST request to:", endpoint, "with data:", data);
  const response = await apiService.post<T>(endpoint, data);
  return response.data;
};
// Basic PUT request wrapper
export const putRequest = async <T>(endpoint: string, data: any): Promise<T> => {
  console.log("PUT request to:", endpoint, "with data:", data);
  const response = await apiService.put<T>(endpoint, data);
  return response.data;
};
// Basic DELETE request wrapper
export const deleteRequest = async <T>(endpoint: string): Promise<T> => {
  const response = await apiService.delete<T>(endpoint, { withCredentials: true });
  // אם אין תוכן (204), נחזיר אובייקט הצלחה ריק
  if (response.status === 204) {
    return { success: true } as T;
  }
  return response.data;
};
// API health check endpoint
export const CheckHealth = async () => {
  const response = await apiService.get('/health');
  return response.data;
};
// :white_check_mark: NEW: Fetch all dietary restriction names from the server
export type DietaryOption = {
  id: string;
  name: string;
};
export const fetchDietaryRestrictions = async (): Promise<DietaryOption[]> => {
// :white_check_mark: NEW: Fetch all dietary restriction names from the server
// :white_check_mark: NEW: Fetch all dietary restriction names from the server
// export const fetchDietaryRestrictions = async (): Promise<string[]> => {
  try {
    const response = await apiService.get<DietaryOption[]>('/dietary-restrictions');
    return response.data;
  } catch (error) {
    console.error('Failed to fetch dietary restrictions:', error);
    throw new Error('Could not fetch dietary restrictions');
  }
};
export const checkPermission = async (eventId: string, userId: string): Promise<boolean | null> => {
  try {
    const result = await getRequest<CheckPermissionResponse>(`/menu-actions/createEditAndRemoveDishRoute/${eventId}/${userId}`);
    return result.canEdit;
  } catch (error) {
    console.error("שגיאה בבדיקת הרשאות:", error);
    return false;
  }
};
export const UseHandleMenuActionFunction = async (menuAction: MenuAction,userId:string): Promise<menuActresponse> => {
  try {
    const result = await postRequest<menuActresponse>(`/menu-actions/`, {
      menuAction,
      userId,
    });
    return result;
  } catch (error) {
    console.log("שגיאה בפעולה", error);
    return {
    status: 500,
    body: {
      success: false,
      error: "שגיאה בפעולה",
      data: error
    } };
}};