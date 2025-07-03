import { EventsResponse } from '@eventix/shared';
// import axios, { AxiosInstance } from 'axios';
// import Cookies from 'js-cookie';
<<<<<<< HEAD
// const BASE_URL = 'http://localhost:3001/api/';
// export const apiService: AxiosInstance = axios.create({
//   baseURL: BASE_URL,
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });
=======

 


>>>>>>> origin/main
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
// ============================================================
import axios from 'axios';

import Cookies from 'js-cookie';
const BASE_URL = 'http://localhost:3001/api/';
// Create a pre-configured Axios instance for API communication
import { AxiosInstance } from 'axios';
export const apiService :AxiosInstance = axios.create({
  baseURL: BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
   
});

// בקשת טוקן מה־cookie והוספה לכותרת
import type { AxiosRequestConfig } from 'axios';
apiService.interceptors.request.use(
  (config: AxiosRequestConfig) => {
    const token = Cookies.get('token');
    if (token && config.headers) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error: any) => Promise.reject(error)
);

// טיפול בתשובות שגיאה
// Handle global response errors
// ==========================================================
apiService.interceptors.response.use(
  (response: any) => response,
  (error: any) => {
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
  const response = await apiService.delete<T>(endpoint);
  return response.data;
};
// API health check endpoint
export  const CheckHealth = async () => {
  const response = await apiService.get('/health');
  return response.data;
};
// :white_check_mark: NEW: Fetch all dietary restriction names from the server
export const fetchDietaryRestrictions = async (): Promise<string[]> => {
  try {
    const response = await apiService.get<string[]>('/dietary-restrictions');
    return response.data;
  } catch (error) {
    console.error('Failed to fetch dietary restrictions:', error);
    throw new Error('Could not fetch dietary restrictions');
  }
};
// ===============================================