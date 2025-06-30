import { EventsResponse } from '@eventix/shared';
import axios, { AxiosInstance } from 'axios';
import Cookies from 'js-cookie';

const BASE_URL = 'http://localhost:3001/api/';

const instance: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// בקשת טוקן מה־cookie והוספה לכותרת
instance.interceptors.request.use(
  (config) => {
    const token = Cookies.get('token');
    if (token) {
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// טיפול בתשובות שגיאה
instance.interceptors.response.use(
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

// כל הפעולות בתוך אובייקט אחד
const apiService = {
  getRequest: async <T>(endpoint: string): Promise<T> => {
    const response = await instance.get<T>(endpoint);
    return response.data;
  },

  postRequest: async <T>(endpoint: string, data: any): Promise<T> => {
    const response = await instance.post<T>(endpoint, data);
    return response.data;
  },

  putRequest: async <T>(endpoint: string, data: any): Promise<T> => {
    const response = await instance.put<T>(endpoint, data);
    return response.data;
  },

  deleteRequest: async <T>(endpoint: string): Promise<T> => {
    const response = await instance.delete<T>(endpoint);
    return response.data;
  },

  checkHealth: async () => {
    const response = await instance.get('/health');
    return response.data;
  },

  // כאן אפשר להוסיף גם פונקציות מיוחדות כמו getEvents
  getEvents: async (page:number=1,limit:number=5): Promise<EventsResponse> => {
    const response = await instance.get(`/events?page=${page}&limit=${limit}`);
    return response.data;
  },
  // getEvents: async (page: number = 1, limit: number = 5): Promise<EventsResponse> => {
  //   const response = await instance.get<EventsResponse>(`/events?page=${page}&limit=${limit}`);
  //   return response.data;
  // },

};

export default apiService;
