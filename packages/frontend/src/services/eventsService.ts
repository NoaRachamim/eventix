import { Event,AccessLevel } from '@eventix/shared';
import { getRequest ,postRequest} from './apiServices';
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

interface JoinEventResponse {
  success: boolean;
  data: Event;
  error?: string;
}

// הפונקציה:
export const handleJoinEvent = async (userId: string, token: string): Promise<Event> => {
  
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




