import axios, { AxiosInstance } from 'axios';
import Cookies from 'js-cookie';
import { MenuAction } from '@eventix/shared';
import { promises } from 'dns';

const BASE_URL = 'http://localhost:3001/api/';
interface CheckPermissionResponse {
  success: boolean;
  canEdit: boolean;
}

export const apiService: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});


apiService.interceptors.request.use(
  (config) => {
    const token = Cookies.get('token'); // לקרוא מה-cookie
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);


apiService.interceptors.response.use(
  (response) => response,
  (error) => {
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


export const getRequest = async <T>(endpoint: string): Promise<T> => {
  const response = await apiService.get<T>(endpoint);
  return response.data;
};


export const postRequest = async <T>(endpoint: string, data: any): Promise<T> => {
  const response = await apiService.post<T>(endpoint, data);
  return response.data;
};



export const putRequest = async <T>(endpoint: string, data: any): Promise<T> => {
  const response = await apiService.put<T>(endpoint, data);
  return response.data;
};


export const deleteRequest = async <T>(endpoint: string): Promise<T> => {
  const response = await apiService.delete<T>(endpoint);
  return response.data;
};


export const checkHealth = async () => {
  const response = await apiService.get('/health');
  return response.data;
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
export const UseHandleMenuActionFunction = async (menuAction: MenuAction,userId:string): Promise<void> => {
  try {
    const result = await postRequest<MenuAction>(`/menu-actions/`, { menuAction ,userId});
  } catch (error) {
    console.log("שגיאה בפעולה")
  }
};

