import {  EventsUserResponse } from '@eventix/shared';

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
import { get } from 'axios';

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
getCompletedEvents: async (): Promise<Event[]> => {
  const response = await getRequest<EventsResponse>(`/events/completed`);
  if (response.success && response.data) {
    return response.data;
  }
  throw new Error(response.error || 'Failed to fetch completed events');

   
  },

  // Update event function
  // updateEvent: async (id: string, updatedData: Partial<Event>): Promise<Event> => {
  //   const response = await putRequest<EventResponse>(`/events/${id}`, updatedData);
  //   if (response.success && response.data) {
  //     return response.data;
  //   }
  //   throw new Error(response.error || 'Failed to update event');
  // },
//   updateEvent: async (id: string, updatedData: Partial<Event>): Promise<Event> => {
//   if (updatedData.thumbnail === null) {
//     // אם התמונה נדרשת להסרה (null), נשלח בקשה לעדכון האירוע עם null בתור thumbnail
//     updatedData.thumbnail = null;
//     const response = await putRequest<EventResponse>(`/events/${id}`, updatedData);
//     if (response.success && response.data) {
//       return response.data;
//     }
//     throw new Error(response.error || 'Failed to update event');
//   }

//   // אם יש תמונה, נשתמש ב- updateEventWithImage לעדכון
//   const formData = new FormData();
//   Object.keys(updatedData).forEach((key) => formData.append(key, updatedData[key as keyof typeof updatedData] as string | Blob));
//   return updateEventWithImage(id, formData); // זו הפונקציה לעדכון עם תמונה
// },
updateEvent: async (id: string, updatedData: Partial<Event>): Promise<Event> => {
  if (updatedData.thumbnail === null) {
    // אם התמונה נדרשת להסרה (null), נשלח בקשה לעדכון האירוע עם null בתור thumbnail
    updatedData.thumbnail = null; // אפשר להקצות null כאן
    const response = await putRequest<EventResponse>(`/events/${id}`, updatedData);
    if (response.success && response.data) {
      return response.data;
    }
    throw new Error(response.error || 'Failed to update event');
  }

  // אם יש תמונה, נשתמש ב- updateEventWithImage לעדכון
  const formData = new FormData();
  Object.keys(updatedData).forEach((key) => formData.append(key, updatedData[key as keyof typeof updatedData] as string | Blob));
  return updateEventWithImage(id, formData); // זו הפונקציה לעדכון עם תמונה
},


updateEventWithImage: async (id: string, formData: FormData): Promise<Event> => {
  const response = await fetch(`/api/events/${id}`, {
    method: 'PUT',
    body: formData,
    // שימי לב: אין להוסיף Content-Type, הדפדפן מוסיף אותו לבד עם boundary
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(`Failed to update event. Server response: ${text}`);
  }

  const json = await response.json();

  if (json.success && json.data) {
    return json.data as Event;
  } else {
    throw new Error(json.error || 'Failed to update event');
  }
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
      const response = await postRequest<{ success: boolean; data?: EventWithUserInfo; error?: string, status?: number; }>(
        '/events/JoiningTheEvent',
        { token }
      );

      if (response.success) {
        const role = response.data?.role;


        if (response.status === 201) {
          return { status: 201, message: 'הצטרפת בהצלחה לאירוע' };
        } 
        else if (response.status === 202) {
          return { status: 202, message: 'הצטרפת לרשימת ההמתנה לאירוע' };
        }

        const msg =
          role === 'participant'
            ? 'הצטרפת בהצלחה'
            : 'הצטרפת לרשימת הממתינים להשתתפות באירוע';
        return { status: 200, message: msg };
      // } else {
      //   throw {
      //     response: { status: 400, data: { error: response.error } },
      //   };
      // }
    } else {
      const error = new Error(response.error);
      (error as any).response = { status: 400, data: { error: response.error } };
      throw error;
    }    
    } catch (error: any) {
      let errorMessage = 'שגיאה בלתי צפויה בהצטרפות לאירוע.';

      if (error.response && error.response.status) {
        const status = error.response.status;
        const serverError = error.response.data?.error;
        switch (status) {
          case 400:
            errorMessage = serverError || 'חסרים פרטי טוקן או משתמש.';
            break;
          case 401:
          case 403:
            errorMessage = serverError || 'אין גישה.';
            break;
          case 404:
            errorMessage = serverError || 'האירוע לא נמצא.';
            break;
          case 409:
            errorMessage = serverError || 'כבר הצטרפת לאירוע.';
            break;
          case 410:
            errorMessage = serverError || 'הקישור פג תוקף.';
            break;
          default:
            errorMessage = serverError || `שגיאת שרת (${status})`;
        }
      } else if (error.message) {
        errorMessage = error.message;
      }

      throw new Error(errorMessage);
    }
  }

  ,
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
  getUsersWithManyEvents: async (): Promise<number> => {
    try {
      const response = await getRequest<{ success: boolean; data: number; error?: string }>(
        'events/users-with-many-events'
      );
      if (response.success) {
        return response.data;
      } else {
        throw new Error(response.error || 'Failed to fetch users count');
      }
    } catch (error) {
      console.error('Error fetching users count:', error);
      throw error;
    }
  }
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
  updateEventWithImage,
  getEventsCreatedThisMonth,
  getUsersWithManyEvents
} = eventService;

export default eventService;
