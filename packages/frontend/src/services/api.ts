import axios from 'axios';
import { Event, EventsResponse, EventResponse } from '@eventix/shared';

const API_URL = process.env.REACT_APP_API_URL;

const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export const apiService = {
  // Health check
  checkHealth: async () => {
    const response = await apiClient.get('/health');
    return response.data;
  },

  // Get all events
  getEvents: async (): Promise<Event[]> => {
    const response = await apiClient.get<EventsResponse>('/events');
    if (response.data.success && response.data.data) {
      return response.data.data;
    }
    throw new Error(response.data.error || 'Failed to fetch events');
  },

  // Get specific event
  getEvent: async (id: string): Promise<Event> => {
    const response = await apiClient.get<EventResponse>(`/events/${id}`);
    if (response.data.success && response.data.data) {
      return response.data.data;
    }
    throw new Error(response.data.error || 'Failed to fetch event');
  },
  login: async (email: string, password: string): Promise<{ success: boolean; token?: string; error?: string }> => {
    try {
      const response = await apiClient.post('/auth/login', { email, password }, { withCredentials: true });
      return response.data;
    } catch (error: any) {
      console.log(JSON.stringify(error));
      
      return {
        success: false,
        error: error?.response?.data?.error || "Something went wrong",
      };
    }
  }
  ,
  getProtectedData: async (): Promise<{ message: string }> => {
    const response = await apiClient.get('/protected', { withCredentials: true });
    return response.data;
  },
  fetchDietaryRestrictions: async (): Promise<string[]> => {
    try {
      const response = await apiClient.get<string[]>('/dietary-restrictions');
      return response.data;
    } catch (error) {
      console.error('Failed to fetch dietary restrictions:', error);
      throw new Error('Could not fetch dietary restrictions');
    }
  }
  };