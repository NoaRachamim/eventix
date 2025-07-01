import { Event, EventResponse } from '@eventix/shared';
import apiService from './apiServices';

const eventService = {
  getEvents: async (page: number = 1, limit: number = 5): Promise<{
    success: boolean;
    data: Event[];
    totalPages: number;
    currentPage: number;
  }> => {
    const response = await apiService.getEvents(page, limit);

    return {
      success: response.success,
      data: response.data,
      totalPages: response.totalPages ?? 1,
      currentPage: response.currentPage ?? 1,
    };
  },

  getEventById: async (eventId: string): Promise<Event> => {
    const response = await apiService.getRequest<EventResponse>(`/events/${eventId}`);
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to fetch event');
  },

  // Update event function
  updateEvent: async (id: string, updatedData: Partial<Event>): Promise<Event> => {
    const response = await apiService.putRequest<EventResponse>(`/events/${id}`, updatedData);
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to update event');
  },
};

export default eventService;
