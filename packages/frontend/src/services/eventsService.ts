import { Event,AccessLevel } from '@eventix/shared';
import { apiService } from './apiServices';
import { getRequest } from './apiServices';
import {EventDetailsView} from '@eventix/shared'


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

export interface SharedEventResponse {
  success: boolean;
  error?: string;
  data: {
    eventPreview: EventDetailsView;
    isAuthenticated: boolean;
    accessLevel: AccessLevel;
  };
}


export const fetchEventByToken = async (token: string): Promise<{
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




