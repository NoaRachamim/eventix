import { Event } from '@eventix/shared';
import apiService from './apiServices'; // שם הקובץ שלך עם axios

interface EventsResponse {
  success: boolean;
  data: Event[];
  error?: string;
}

interface EventResponse {
  success: boolean;
  data: Event;
  error?: string;
}

const eventService = {
  getEvents: async (): Promise<Event[]> => {
    const response = await apiService.getRequest<EventsResponse>('/events');
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to fetch events');
  },

  getEventById: async (eventId: string): Promise<Event> => {
    const response = await apiService.getRequest<EventResponse>(`/events/${eventId}`);
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to fetch event');
  },
};

export default eventService;
