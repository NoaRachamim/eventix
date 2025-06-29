import { Event,AccessLevel } from '@eventix/shared';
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

// export interface EventSummary {
//   id: string;
//   title: string;
//   date: string;
//   description: string;
//   // ניתן להוסיף שדות נוספים בהתאם
// }

// export interface EventSummaryResponse {
//   success: boolean;
//   error?: string;
//   data: {
//     isAuthenticated: boolean;
//     event: EventSummary;
//     accessLevel:""
//   };
// }

export interface EventParticipant {
  name: string;
  dietaryRestrictions: string[];
}

// export interface EventSummary {
//   id: string;
//   title: string;
//   description?: string;
//   location: string;
//   datetime: string; // ISO string
//   language?: string;
//   mealType: 'meat' | 'vegetarian' | 'vegan' | 'other'; // לפי הערכים האפשריים
//   expectedCount?: number;
//   createdBy?: string;
//   createdAt?: string;
//   updatedAt?: string;
//   participants?: EventParticipant[];
// }


export interface EventSummaryResponse {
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
  accessLevel: 'view_only' | 'join_and_edit'; // או מה שה-ENUM שלך תומך בו
}> => {
  const response = await getRequest<EventSummaryResponse>(`/share-link/by-token/${token}`);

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




// {
//   "success": true,
//   "data": {
//       "eventPreview": {
//           "id": "10a6d863-79fb-4d5a-a0ff-f131cfb267ce",
//           "title": "ttftyfyu1 Dinner",
//           "datetime": "2024-04-15T16:00:00+00:00",
//           "location": "123 Main St, City",
//           "mealType": "meat"
//       },
//       "accessLevel": "view_only",
//       "isAuthenticated": false
//   }
// }


// {
//   "success": true,
//   "data": {
//       "eventPreview": {
//           "id": "10a6d863-79fb-4d5a-a0ff-f131cfb267ce",
//           "title": "ttftyfyu1 Dinner",
//           "description": "Monthly team dinner at Italian restaurant",
//           "location": "123 Main St, City",
//           "datetime": "2024-04-15T16:00:00+00:00",
//           "language": "en",
//           "mealType": "meat",
//           "expectedCount": 10,
//           "createdBy": "1ca62447-e5e3-4188-b18d-1a3373bd9100",
//           "createdAt": "2025-06-12T11:46:28.935+00:00",
//           "updatedAt": "2025-06-12T11:46:28.935+00:00",
//           "participants": [
//               {
//                   "name": "אביגיל צירנוביצקי",
//                   "dietaryRestrictions": []
//               }
//           ]
//       },
//       "accessLevel": "view_only",
//       "isAuthenticated": true
//   }
// }
