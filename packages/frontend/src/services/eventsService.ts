
import { EventsResponse } from '@eventix/shared';
import { Event } from '@eventix/shared/src/types';
import { getRequest } from './apiServices';
import { EventResponse } from '@eventix/shared';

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
  getEvents: async (page:number=1,limit:number=5): Promise<
  {   success: boolean;
    data: Event[];
    totalPages: number;
    currentPage: number;}> => {

     const response = await getRequest<EventsResponse>(`/events?page=${page}&limit=${limit}`);
   console.log("aaa",response.data)
     return {
      success: response.success,
      data: response.data,
      totalPages: response.totalPages || 1,
      currentPage: response.currentPage || 1,
    };
    
  
  },

  getEventById: async (eventId: string): Promise<Event> => {
    const response = await getRequest<EventResponse>(`/events/${eventId}`);
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to fetch event');
  },
};

export default eventService;
