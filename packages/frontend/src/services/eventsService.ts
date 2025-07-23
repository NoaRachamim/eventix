import { Event, AccessLevel, EventsUserResponse } from '@eventix/shared';
import { EventResponse, EventsResponse } from '@eventix/shared';
import { EventDetailsView } from '@eventix/shared/src';
import { getRequest, postRequest, putRequest, deleteRequest } from './apiServices';
export interface SharedEventResponse {
  success: boolean;
  error?: string;
  data: {
    eventPreview: EventDetailsView;
    isAuthenticated: boolean;
    accessLevel: AccessLevel;
  };
}

interface JoinEventResponse {
  success: boolean;
  data: Event;
  error?: string;
}
interface UserEventsResponse {
  success: boolean;
  data: (Event & { role: string })[];
  total: number; // סך כל הפריטים לאחר סינון
}
const PAGE_SIZE_DEFAULT = 150;

const eventService = {
  getEvents: async (page: number = 1, limit: number = 5): Promise<{
    success: boolean;
    data: Event[];
    totalPages: number;
    currentPage: number;
    totalItems:number
  }> => {

     const response = await getRequest<EventsResponse>(`/events?page=${page}&limit=${limit}`);
   console.log("aaa",response.data)
     return {
      success: response.success,
      data: response.data,
      totalPages: response.totalPages ?? 1,
      currentPage: response.currentPage ?? 1,
      totalItems:response.totalItems??0
    };
  },
  getEventsForUser: async (page: number = 1, limit: number = 5): Promise<{
  success: boolean;
  data: { event: Event; role: string }[];  // ← שינוי כאן
  totalPages: number;
  currentPage: number;
  totalItems: number;
}> => {
  debugger
  const response = await getRequest<EventsUserResponse>(`/events/getAllEventsForUser?page=${page}&limit=${limit}`);

  return {
    success: response.success,
    data: response.data, // עכשיו כולל גם role לצד כל event
    totalPages: response.totalPages ?? 1,
    currentPage: response.currentPage ?? 1,
    totalItems: response.totalItems ?? 0,
  };
},


  getEventById: async (eventId: string, checkAuth: boolean = true): Promise<Event> => {
  const url = `/events/${eventId}?checkAuth=${checkAuth}`;
  const response = await getRequest<EventResponse>(url);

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
  
  fetchEventDetails: async (eventId: string): Promise<Event> => {
    const response = await getRequest<EventResponse>(`/events/${eventId}`);
    if (response.success && response.data) {
      return response.data;
    } else {
      throw new Error(response.error || 'Failed to fetch event');
    }
  },

  fetchEventByToken: async (token: string): Promise<{
    event: EventDetailsView;
    isAuthenticated: boolean;
    accessLevel: AccessLevel;
  }> => {
    const response = await getRequest<SharedEventResponse>(`/share-link/by-token/${token}`);
    if (response.success && response.data) {
      return {
        event: response.data.eventPreview,
        isAuthenticated: response.data.isAuthenticated,
        accessLevel: response.data.accessLevel,
      };
    } else {
      throw new Error(response.error || 'event isn\'t exist or expired');
    }
  },

  handleJoinEvent: async (userId: string, token: string): Promise<Event> => {
    try {
      const response = await postRequest<JoinEventResponse>(
        '/events/JoiningTheEvent',
        { userId, token }
      );

      if (response.success && response.data) {
        return response.data;
      } else {
        throw new Error(response.error || 'Unknown error');
      }

    } catch (error: any) {
      let errorMessage = 'Failed to join event: An unexpected error occurred.';

      if (error.response && error.response.status) {
        switch (error.response.status) {
          case 400:
            errorMessage = error.response.data?.error || 'Missing token or user data.';
            break;
          case 404:
            errorMessage = error.response.data?.error || 'Invalid or expired link.';
            break;
          case 410:
            errorMessage = error.response.data?.error || 'Link has expired.';
            break;
          case 403:
            errorMessage = error.response.data?.error || 'Access denied or event is full.';
            break;
          case 409:
            errorMessage = error.response.data?.error || 'You have already joined this event.';
            break;
          case 500:
            errorMessage = error.response.data?.error || 'Internal server error.';
            break;
          default:
            errorMessage = error.response.data?.error || `Server error: ${error.response.status}`;
        }
      } else if (error.message) {
        errorMessage = error.message;
      }

      throw new Error(errorMessage);
    }
  },

  getUserEventsWithFilter: async (
    page: number = 1,
    limit: number = PAGE_SIZE_DEFAULT,
    filters: Record<string, any> = {}
  ): Promise<{
    success: boolean;
    data: (Event & { role: string })[];
    totalPages: number;
    currentPage: number;
    totalItems: number;
  }> => {
    // בניית query string עם page, limit ושאר המסננים
    const params = new URLSearchParams({
      page: page.toString(),
      pageSize: limit.toString(),
      ...filters,
    });

    const response = await fetch(`/api/user/events?${params.toString()}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',

      },
    });

    if (!response.ok) {
      throw new Error('Failed to fetch user events');
    }

    const json: UserEventsResponse = await response.json();

    const totalItems = json.total ?? 0;
    const totalPages = Math.max(1, Math.ceil(totalItems / limit));

    return {
      success: json.success,
      data: json.data,
      totalPages,
      currentPage: page,
      totalItems,
    };
  },
};


// כאן מייצאים גם את הפונקציות עצמן
export const {
  getEvents,
  getEventById,
  fetchEventDetails,
  fetchEventByToken,
  handleJoinEvent,
  getUserEventsWithFilter
} = eventService;

export default eventService;
