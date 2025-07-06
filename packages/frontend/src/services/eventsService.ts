
import { EventsResponse, EventResponse } from '@eventix/shared/src/types';
import { Event } from '@eventix/shared/src/types';
import { deleteRequest, getRequest, postRequest, putRequest } from './apiServices';

// interface EventsResponse {
//   success: boolean;
//   data: Event[];
//   error?: string;
// }

// interface EventResponse {
//   success: boolean;
//   data: Event;
//   error?: string;
// }

const eventService = {
  getEvents: async (page: number = 1, limit: number = 5): Promise<{
    success: boolean;
    data: Event[];
    totalPages: number;
    currentPage: number;
  }> => {

    const response = await getRequest<EventsResponse>(`/events?page=${page}&limit=${limit}`);
    console.log("aaa", response.data)
    return {
      success: response.success,
      data: response.data,
      totalPages: response.totalPages ?? 1,
      currentPage: response.currentPage ?? 1,
    };
  },

  getEventById: async (eventId: string): Promise<Event> => {
    const response = await getRequest<EventResponse>(`/events/${eventId}`);
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to fetch event');
  },

  // Update event function
  updateEvent: async (id: string, updatedData: Partial<Event>): Promise<Event> => {
    const response = await putRequest<EventResponse>(`/events/${id}`, updatedData);
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to update event');
  },

  // Delete event function
  delete: async (id: string): Promise<void> => {
    const response = await deleteRequest<EventResponse>(`/events/${id}`);
    if (!response.success) {
      throw new Error(response.error || 'Failed to delete event');
    }
  },
  // Create event function
  createEvent: async (eventData: any): Promise<Event> => {
    const response = await postRequest<EventResponse>(`/events`, eventData);
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to create event');
  },
};

export default eventService;
