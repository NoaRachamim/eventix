import { Event } from '@eventix/shared';
import { apiService } from './apiServices';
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