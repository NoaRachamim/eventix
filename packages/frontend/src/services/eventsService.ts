// import { Event } from '@eventix/shared';
// import { apiService, postRequest } from './apiServices';
// import { getRequest } from './apiServices';
// import { useTranslation } from 'react-i18next';
// import { EventsResponse } from '@eventix/shared';
// import { EventResponse } from '@eventix/shared';
import { EventsResponse } from '@eventix/shared';
import { Event } from '@eventix/shared/src/types';
// import { EventResponse } from '@eventix/shared';
import { AccessLevel } from '@eventix/shared';
import { EventDetailsView } from '@eventix/shared/src';
import { deleteRequest, putRequest, getRequest, postRequest } from './apiServices';

// interface EventsResponse {
//   success: boolean;
//   data: Event[];
//   error?: string;
// }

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

interface UserEventsResponse {
  success: boolean;
  data: (Event & { role: string })[];
  total: number; // סך כל הפריטים לאחר סינון
}
const PAGE_SIZE_DEFAULT = 150;

export interface EventParticipant {
  userId: string;
  name: string;
  dietaryRestrictions: string[] | string;
}

interface UserEventInfo {
  role: string;
  joined_at: string;
  status: string;
  // שדות אחרים מטבלת user_events אם יש
}

// טיפוס שמכיל גם אירוע וגם מידע משתמש
interface EventWithUserInfo extends Event, UserEventInfo { }

const eventService = {
  getEvents: async (page: number = 1, limit: number = 5): Promise<{
    success: boolean;
    data: Event[];
    totalPages: number;
    currentPage: number;
    totalItems: number
  }> => {

    const response = await getRequest<EventsResponse>(`/events?page=${page}&limit=${limit}`);
    console.log("aaa", response.data)
    return {
      success: response.success,
      data: response.data,
      totalPages: response.totalPages ?? 1,
      currentPage: response.currentPage ?? 1,
      totalItems: response.totalItems ?? 0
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
  getCompletedEvents: async (): Promise<Event[]> => {
    const response = await getRequest<EventsResponse>(`/events/completed`);
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to fetch completed events');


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

handleJoinEvent: async (
  token: string
): Promise<{ status: number; message: string }> => {
  try {
    const response = await postRequest<{
      success: boolean;
      data?: EventWithUserInfo;
      error?: string;
      status?: number | string;
      message?: string;
      messageDetail?: string;
    }>('/events/JoiningTheEvent', { token });

    const status =
      typeof response.status === 'string'
        ? parseInt(response.status, 10)
        : response.status ?? 0;

    const messagePrefix = "Eventix: ";

    switch (status) {
      case 201:
        return {
          status,
          message:
            messagePrefix +
            (response.message || "הצטרפת בהצלחה! " + (response.messageDetail || "")),
        };

      case 202:
        return {
          status,
          message:
            messagePrefix +
            (response.message || "נרשמת לרשימת ההמתנה. " + (response.messageDetail || "")),
        };

      case 401:
        return {
          status,
          message: messagePrefix + (response.error || "טוקן לא תקין או שגוי"),
        };

      case 403:
        return {
          status,
          message: messagePrefix + (response.error || "גישה לקריאה בלבד"),
        };

      case 404:
        return {
          status,
          message: messagePrefix + (response.error || "האירוע לא נמצא"),
        };

      case 409:
        return {
          status,
          message: messagePrefix + (response.error || "כבר מחובר לאירוע זה"),
        };

      case 410:
        return {
          status,
          message: messagePrefix + (response.error || "הקישור פג תוקף"),
        };

      case 500:
        return {
          status,
          message:
            messagePrefix + (response.error || "שגיאה בשרת במהלך הטיפול בבקשה"),
        };

      default:
        return {
          status,
          message: messagePrefix + (response.error || "שגיאה לא ידועה"),
        };
    }
  } catch (error: any) {
    if (error.response) {
      const status = error.response.status;
      const responseData = error.response.data || {};
      const messagePrefix = "Eventix: ";

      switch (status) {
        case 401:
        case 403:
        case 404:
        case 409:
        case 410:
        case 500:
          return {
            status,
            message: messagePrefix + (responseData.error || "שגיאה בשרת"),
          };
        default:
          return {
            status,
            message: messagePrefix + (responseData.error || "שגיאה לא ידועה"),
          };
      }
    } else {
      return {
        status: 0,
        message: "Eventix: " + (error.message || "שגיאה בתקשורת עם השרת"),
      };
    }
  }
},




  getParticipantsWithDiets: async (eventId: string): Promise<EventParticipant[]> => {
    const response = await getRequest<{ success: boolean; data: EventParticipant[]; error?: string }>(
      `/events/getParticipantOfEvent/${eventId}`
    );


    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to fetch participants');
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

  //אנליטיקות
  getEventsCreatedThisMonth: async (): Promise<any> => {
    try {
      const response = await getRequest<any>('events/events-created-this-month');
      return response;  // מחזיר את התגובה המלאה, כך שבצד הלקוח תוכל לשלוף את המפתח הנכון
    } catch (error) {
      console.error('Error fetching event count:', error);
      return { eventsCreatedThisMonth: -1 };  // ערך ברירת מחדל אם יש בעיה
    }
  },

};



// כאן מייצאים גם את הפונקציות עצמן
export const {
  getEvents,
  getEventById,
  fetchEventDetails,
  fetchEventByToken,
  handleJoinEvent,
  getParticipantsWithDiets,
  getUserEventsWithFilter,
  getEventsCreatedThisMonth
} = eventService;

export default eventService;
