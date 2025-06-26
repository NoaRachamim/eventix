import { Event } from '@eventix/shared';
import { getRequest } from './apiServices';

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

export interface EventSummary {
  id: string;
  title: string;
  date: string;
  description: string;
  // ניתן להוסיף שדות נוספים בהתאם
}

export interface EventSummaryResponse {
  success: boolean;
  error?: string;
  data: {
    isAuthenticated: boolean;
    event: EventSummary;
  };
}

export const fetchEventByToken = async (token: string): Promise<{
  event: EventSummary;
  isAuthenticated: boolean;
}> => {
  const response = await getRequest<EventSummaryResponse>(`/share-link/by-token/${token}`);

  if (response.success && response.data) {
    return {
      event: response.data.event,
      isAuthenticated: response.data.isAuthenticated,
    };
  } else {
    throw new Error(response.error || 'event isn\'t exist or expired');
  }
};



export const fetchEvents = async (): Promise<Event[]> => {
  const fetchedEvents = await getRequest<EventsResponse>('/events');

  if (fetchedEvents.success && fetchedEvents.data) {
    return fetchedEvents.data;
  } else {
    throw new Error(fetchedEvents.error || 'Failed to fetch events');
  }
};


export const fetchEventDetails = async (eventId: string): Promise<Event> => {
  const response = await getRequest<EventResponse>(`/events/${eventId}`);
  const fullEvent = response;

  if (fullEvent.success && fullEvent.data) {
    return fullEvent.data;
  } else {
    throw new Error(fullEvent.error || 'Failed to fetch event');
  }
};