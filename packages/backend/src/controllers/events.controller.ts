import { Request, Response } from 'express';
import { countUsersWithMoreThanTwoEvents, createEvent, createEventShareLink, deleteEvent, getAllEvents, getCompletedEvents, getEventAttendees, getEventById, getEventPreviewHtml, getEventsCreatedThisMonth, getMonthlyEventCreationStats, getParticipantOfEvent, handleJoinEvent, updateEvent } from '../services/events.service';
// import { EventsResponse, EventResponse, AttendeesResponse, UserEvent } from '@eventix/shared/src/types';
// import { getAllEvents, getEventAttendees, getEventById, handleJoinEvent, createEvent, getParticipantOfEvent, updateEvent,deleteEvent } from '../services/events.service';
import { AttendeesResponse, EventResponse, EventsResponse, MealType, UserEvent } from '@eventix/shared';

import fs from 'fs';
import { JwtPayload } from 'jsonwebtoken';
import { supabase } from '../services/database.service';
import { UserEventService } from '../services/event_user.service';
//import { getAllUsers } from '../services/users.service';
import { getAverageActualAttendees } from "../services/events.service";
// import { getUserEventsWithFilter } from '../services/events.service';
const userEventService = new UserEventService();
export const eventsController = {
  getAllEvents: async (req: Request, res: Response) => {
    try {
      // קבלת page ו-limit מה-query עם ערכים ברירת מחדל
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 5;
      const { data, totalItems, totalPages } = await getAllEvents(page, limit);
      const response: EventsResponse = {
        success: true,
        data: data,
        totalItems: totalItems,
        totalPages,
        currentPage: page
      };
      res.json(response);
    } catch (error: any) {
      res.json({ success: false, error: error.message, data: [] } as EventsResponse);
    }
  },
  //  מחזיר אירועים שהסתיימו – מיועד לתצוגה בממשק הניהול
  getCompletedEvents: async (req: Request, res: Response) => {
    try {
      const events = await getCompletedEvents();
      res.json({ success: true, data: events });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  getEventById: async (req: Request & { user?: JwtPayload }, res: Response) => {

    try {
      //ברגד שיהיה middleWare מסודר
      // const userId = req.user?.userId;
      const userId = '04fc1787-e65f-43fc-bed9-4c6902d760ba'
      const eventId = req.params.id
      // const userFlag=req.params?.flag? req.params.flag : false
      const checkAuth = req.query.checkAuth !== 'false';

      //שולחים לפעולה של חיפש אירוע של משתמש
      const userEvent = await userEventService.getUserEventByUserId(userId);
      console.log(userEvent)
      //מוודא שלמשתמש יש גישה לראות את פרטי האירוע
      if (checkAuth) {
        if (userEvent.find(x => x.eventId == eventId && x.userId == userId) == null)
          return res.status(404).json({ success: false, error: 'you dont have access to see this event' });
      }
      //שולחת לפעולה של הדתה לקבל את פרטי האירוע
      const event = await getEventById(req.params.id);
      console.log(event)
      if (!event) {
        return res.status(404).json({ success: false, error: 'Event not found' });
      }
      const response: EventResponse = { success: true, data: event };
      res.json(response);
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },
  previewEventHtml: async (req: Request, res: Response) => {
    try {
      const html = await getEventPreviewHtml(req.params.id);
      res.setHeader('Content-Type', 'text/html');
      res.send(html);
    } catch (error: any) {
      res.status(404).send(error.message || 'שגיאה בטעינת האירוע');
    }
  },


  //פעולה להוספת אירוע
  createEvent: async (req: Request & { user?: JwtPayload }, res: Response) => {
    console.log("📸 File received:", req.file);
    const {
      title,
      description,
      location,
      datetime,
      language,
      mealType,
      expectedCount,
    } = req.body;
    // // ולידציה דינמית לשדות חובה
    // if (!title || !datetime) {
    //   return res.status(400).json({
    //     success: false,
    //     error: 'Missing required fields: title, datetime, or createdBy'
    //   });
    // }

    // // בדיקת ערך לערך מספרי
    // if (typeof expectedCount != 'number') {
    //   return res.status(400).json({
    //     success: false,
    //     error: 'The type of expectedCount and actualCount must be a number'
    //   });
    // }
    // // בדיקת ערך לערך מספרי
    // if (typeof expectedCount != 'number') {
    //   return res.status(400).json({
    //     success: false,
    //     error: 'Expected count must be a number',
    //   });
    // }
    // try {
    //   //שולפת את האירוע מהבודי
    //   // createdBy req.user?.userId,
    //   const event = { ...req.body, createdBy: '04fc1787-e65f-43fc-bed9-4c6902d760ba' }
    // if (!title || !datetime) {
    //   return res.status(400).json({ success: false, error: 'Missing required fields' });
    // }

    try {
      let imagePath = null;

      if (req.file) {
        const file = req.file;
        const buffer = fs.readFileSync(file.path);
        const sanitizedFileName = file.originalname
          .normalize("NFD")                      // מפרק תווים עם ניקוד
          .replace(/[\u0300-\u036f]/g, "")       // מסיר ניקוד
          .replace(/[^\w.-]/g, "_");             // כל תו שאינו אות, מספר, מקף, קו תחתון או נקודה – יהפוך לקו תחתון
        const fileName = `event-thumbnails/${Date.now()}_${sanitizedFileName}`;

        const { error } = await supabase.storage
          .from('event-thumbnails')
          .upload(fileName, buffer, {
            contentType: file.mimetype,
          });

        if (error) {
          console.error('Upload error:', error);
          return res.status(500).json({ success: false, error: 'Failed to upload image' });
        }

        imagePath = fileName;
      }

      const event = {
        ...req.body,
        createdBy: req.user?.userId,
        thumbnail: imagePath, // שים את הנתיב של Supabase
      };
      //שןלחת לפעולה שכתובה בדתה
      const newEvent = await createEvent(event)
      console.log(newEvent)
      // החזירה אירוע חדש אם הפעולה מחזירה תגובה של 200 הצליח
      if (newEvent) {
        //לקחת את הuserId cookies
        const u: Omit<UserEvent, 'id'> = {
          // userId: req.user?.userId,
          userId: '04fc1787-e65f-43fc-bed9-4c6902d760ba',
          eventId: newEvent.id,
          role: 'admin',
          joinedAt: new Date()
        }
        await userEventService.createUserEvent(u)
        const response = {
          success: true,
          data: newEvent
        }
        const newShareLink = await createEventShareLink(newEvent.id, req.user?.userId, 'join_and_edit');
        console.log(newShareLink)
        return res.status(200).json(response)


      }
      //אחרת מחזירה שגיאה
      else {
        const response = {
          success: false,
          error: 'you dont enter a new event',
        };
        return res.status(404).json(response);
      }
    }
    //במקרה שלא
    catch (error) {
      console.error('Error fetching event:', error);
      const response = {
        success: false,
        error: 'you dont enter a new event',
      };
      return res.status(404).json(response);
    }
  },
  getParticipantOfEvent: async (req: Request, res: Response) => {
    try {
      const eventId = req.params.id
      const detailsParticipant = await getParticipantOfEvent(eventId)
      console.log(detailsParticipant)
      if (!detailsParticipant)
        return res.status(400).json({ success: false, error: 'אין משתתפים באירוע שלך' })
      return res.status(200).json({ success: true, data: detailsParticipant })
    }
    catch (error) {
      console.log(error)
      return res.status(500).json({ success: false, error: 'אירעה שגיאה' })
    }
  },
  updateEvent: async (req: Request, res: Response) => {
    // try {
    //   const eventId = req.params.id;
    //   const {
    //     title,
    //     description,
    //     location,
    //     datetime,
    //     language,
    //     mealType,
    //     expectedCount,
    //     isLimited
    //   } = req.body;
    //   if (!title || !datetime) {
    //     return res.status(400).json({
    //       success: false,
    //       error: 'Missing required fields: title or datetime',
    //     });
    //   }
    //   const updatedData = {
    //     title,
    //     description,
    //     location,
    //     datetime,
    //     language,
    //     mealType,
    //     expectedCount,
    //     isLimited,
    //     updatedAt: new Date(),
    //   };
    //   const updatedEvent = await updateEvent(eventId, updatedData);
    //   if (!updatedEvent) {
    //     return res.status(404).json({ success: false, error: 'Event not found or not updated' });
    //   }
    //   return res.status(200).json({ success: true, data: updatedEvent });
    const eventId = req.params.id;
    const updates = req.body;
    // const userId = (req as any).user.userId;
    // const userId = '04fc1787-e65f-43fc-bed9-4c6902d760ba';
    try {
      // const updatedEvent = await updateEvent(eventId, updates);
      // const response: EventResponse = { success: true, data: updatedEvent };
      // res.json(response);
    } catch (error: any) {
      console.error('Update error:', error);
      return res.status(500).json({ success: false, error: 'Failed to update event' });
    }
  },
  // updateEvent: async (req: Request, res: Response) => {
  //   const eventId = req.params.id;
  //   const updates = req.body;
  //   const userId = (req as any).user.userId;
  //   try {
  //     const updatedEvent = await updateEvent(eventId, updates, userId);
  //     const response: EventResponse = { success: true, data: updatedEvent };
  //     res.json(response);
  //   } catch (error: any) {
  //     if (error.message === 'Event not found') {
  //       return res.status(404).json({ success: false, error: 'Event not found' });
  //     }
  //     if (error.message.startsWith('Permission denied')) {
  //       return res.status(403).json({ success: false, error: error.message });
  //     }
  //     res.status(500).json({ success: false, error: error.message });
  //   }
  // },
  deleteEvent: async (req: Request, res: Response) => {
    const eventId = req.params.id;
    const userId = (req as any).user.userId;
    // const userId='1ca62447-e5e3-4188-b18d-1a3373bd9100'
    try {
      await deleteEvent(eventId, userId);
      res.status(204).send();
    } catch (error: any) {
      if (error.message === 'Event not found') {
        return res.status(404).json({ success: false, error: 'Event not found' });
      }
      if (error.message.startsWith('Permission denied')) {
        return res.status(403).json({ success: false, error: error.message });
      }
      res.status(500).json({ success: false, error: error.message });
    }
  },


  getEventAttendees: async (req: Request, res: Response) => {
    try {
      const { eventId } = req.params;
      const attendees = await getEventAttendees(eventId);
      const response: AttendeesResponse = { success: true, data: attendees };
      res.json(response);
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message, data: [] } as AttendeesResponse);
    }
  },
  //אפרת עזאני
  joinEvent: async (req: Request & { user?: JwtPayload }, res: Response) => {
    try {
      const token = req.body;
      const userId = req.user?.userId;
      console.log("userId", userId);


      if (!userId || !token) {
        return res.status(400).json({ success: false, error: 'Missing token or user' });
      }
      const result = await handleJoinEvent(userId, token);
      return res.status(result.status).json(result.body);
    } catch (err) {
      console.error('Join error:', err);
      return res.status(500).json({ success: false, error: 'Internal server error' });
    }
  },

  //אנליטיקות
  getEventsCreatedThisMonthController: async (req: Request, res: Response) => {
    try {
      console.log("getEventsCreatedThisMonthController");

      const eventCount = await getEventsCreatedThisMonth();
      console.log("Event count:", eventCount);

      res.json({ eventsCreatedThisMonth: eventCount });
    } catch (error) {
      res.status(500).json({ error: 'An error occurred while fetching the event count' });
    }
  },

  averageActualAttendeesController: async (req: Request, res: Response) => {
    try {
      const avg = await getAverageActualAttendees();
      if (avg === null) {
        return res.status(500).json({ error: "Failed to fetch actual attendees" });
      }
      res.json({ average_actual_attendees_per_event: avg });
    } catch (err) {
      console.error("Controller error:", err);
      res.status(500).json({ error: "Internal server error" });
    }
  },
  //,
//   getUserEventsWithFilter: async (req: Request & { user?: any }, res: Response) => {
//   try {
//     // שליפת page ו-pageSize מה-query, ברירת מחדל 1 ו-150
//     const page = parseInt(req.query.page as string) || 1;
//     const pageSize = parseInt(req.query.pageSize as string) || 150;
//     console.log('Page:', page, 'PageSize:', pageSize);
//     // כל שאר הפרמטרים ב-query יחשבו כ-filters - תיקון כאן!
//     const { page: _p, pageSize: _ps, ...eventFilters } = req.query;
//     // קריאה לפונקציה מה-service
//     let eventObjects = await getUserEventsWithFilter(
//       req,
//       res,
//       page,
//       pageSize,
//       eventFilters,
//     );
//     // אם הפונקציה כבר החזירה תשובה (למשל 401), לא להחזיר שוב
//     if (res.headersSent) return;
//     // סינון - עכשיו עובדים עם המבנה החדש
//     if (eventFilters.title) {
//       eventObjects = eventObjects.filter(eventObj =>
//         eventObj.event.title.toLowerCase().includes((eventFilters.title as string).toLowerCase())
//       );
//     }
//     if (eventFilters.fromDate) {
//       const fromDate = new Date(eventFilters.fromDate as string);
//       eventObjects = eventObjects.filter(eventObj =>
//         new Date(eventObj.event.datetime) > fromDate
//       );
//     }
//     if (eventFilters.toDate) {
//       const toDate = new Date(eventFilters.toDate as string);
//       eventObjects = eventObjects.filter(eventObj =>
//         new Date(eventObj.event.datetime) < toDate
//       );
//     }
//     if (eventFilters.mealType) {
//       const mealTypes = Array.isArray(eventFilters.mealType)
//         ? eventFilters.mealType
//         : [eventFilters.mealType];
//       eventObjects = eventObjects.filter(eventObj =>
//         mealTypes.includes(eventObj.event.mealType as MealType)
//       );
//     }
//     // מיון - עכשיו עובדים עם המבנה החדש
//     switch (eventFilters.sort) {
//       case 'name':
//       case 'title':
//         eventObjects = eventObjects.sort((a, b) =>
//           a.event.title.localeCompare(b.event.title)
//         );
//         break;
//       case 'nameDescending':
//       case 'titleDescending':
//         eventObjects = eventObjects.sort((a, b) =>
//           b.event.title.localeCompare(a.event.title)
//         );
//         break;
//       case 'date':
//         eventObjects = eventObjects.sort((a, b) =>
//           new Date(a.event.datetime).getTime() - new Date(b.event.datetime).getTime()
//         );
//         break;
//       case 'dateDescending':
//         eventObjects = eventObjects.sort((a, b) =>
//           new Date(b.event.datetime).getTime() - new Date(a.event.datetime).getTime()
//         );
//         break;
//       case 'mealType':
//         eventObjects = eventObjects.sort((a, b) =>
//           a.event.mealType.localeCompare(b.event.mealType)
//         );
//         break;
//       case 'mealTypeDescending':
//         eventObjects = eventObjects.sort((a, b) =>
//           b.event.mealType.localeCompare(a.event.mealType)
//         );
//         break;
//       default:
//         // לא למיין
//         break;
//     }
//     // pagination
//     const total = eventObjects.length;
//     const start = (page - 1) * pageSize;
//     const end = start + pageSize;
//     const pagedEventObjects = eventObjects.slice(start, end);
//     console.log('=== Final Response ===');
//     console.log('Total events found:', total);
//     console.log('Paged events:', pagedEventObjects.length);
//     console.log('Response data:', pagedEventObjects);
//     res.json({ success: true, data: pagedEventObjects, total });
//   } catch (error: any) {
//     console.error('Error fetching user events:', error);
//     res.status(500).json({ success: false, error: error.message, data: [] });
//   }
// }
  getUsersWithMoreThanTwoEventsCount:async(req: Request, res: Response) =>{
  try {
    const count = await countUsersWithMoreThanTwoEvents();
    console.log("Users with more than two events:", count);
    res.status(200).json({ success:true,data:count });
  } catch (error: any) {
    res.status(500).json({ error: error.message || "Failed to get users count" });
  }
},

  getMonthlyEventStats: async (req: Request, res: Response) => {
    try {
      // אפשר לקבל פרמטר שנה מה-query, ברירת מחדל לשנה הנוכחית
      const year = parseInt(req.query.year as string) || new Date().getFullYear();
      const stats = await getMonthlyEventCreationStats(year);
      res.json({ success: true, year, data: stats });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  

 
};

