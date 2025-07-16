
import { Request, Response } from 'express';
import { getAllEvents, getEventAttendees, getEventById, handleJoinEvent, createEvent, getParticipantOfEvent, updateEvent, deleteEvent, getUserEventsWithFilter, filterTitle, filterByFromDate, filterByToDate, filterByMealTypes, sortByname, sortBynameDescending, sortByDate, sortByDateDescending, sortByMealType, sortByMealTypeDescending } from '../services/events.service';
import { EventsResponse, EventResponse, AttendeesResponse, UserEvent } from '@eventix/shared/src/types';
import { JwtPayload } from 'jsonwebtoken';
import { Event, MealType } from '@eventix/shared';
import path from 'path'
import fs from 'fs'
import multer from 'multer';
import { UserEventService } from '../services/event_user.service';
//import { getAllUsers } from '../services/users.service';


const userEventService = new UserEventService();

//הגדרת תקיית יעד לשמירת התמונות
const uploadDir = path.join(__dirname, '../uploads')
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir)
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir)//תקיית לשמירת התמונות
  },
  filename: (req, file, cb) => {
    const uniqueName = `${Date.now()}-${file.originalname}`
    cb(null, uniqueName)
  }
})
const upload = multer({ storage })

export const eventsController = {

  uploadImage: upload.single('images'),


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
  //ברגד שיהיה middleWare מסודר
  //  getEventById: async (req: Request& { user?: JwtPayload }, res: Response) => {


// getAllUser: async (req: Request, res: Response) => {
//   try {
//     console.log('Fetching all users');
//     const users = await getAllUsers();
//     res.status(200).json({ success: true, data: users });
//   } catch (error: any) {
//     res.status(500).json({ success: false, error: error.message, data: [] });
//   }
// },



  getEventById: async (req: Request & { user?: JwtPayload }, res: Response) => {
    
    try {
      //ברגד שיהיה middleWare מסודר
      const userId = req.user?.userId;
      const eventId = req.params.id
      // const userFlag=req.params?.flag? req.params.flag : false
      const checkAuth = req.query.checkAuth !== 'false';

      //שולחים לפעולה של חיפש אירוע של משתמש
      const userEvent = await userEventService.getUserEventByUserId(userId);

      console.log(userEvent)
      //מוודא שלמשתמש יש גישה לראות את פרטי האירוע
      if(checkAuth){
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
getUserEventsWithFilter: async (req: Request, res: Response) => {
    try {
      // שליפת page ו-pageSize מה-query string, ברירת מחדל 1 ו-10
      const page = parseInt(req.query.page as string) || 1;
      const pageSize = parseInt(req.query.pageSize as string) || 150;
      // כל שאר הפרמטרים ב-query יחשבו כ-filters
      const { page: _p, pageSize: _ps, ...eventFilters } = req.query;
      // קריאה לפונקציה מה-service
      let events = await getUserEventsWithFilter(
        req,
        res,
        page,
        pageSize,
        eventFilters,
      );
      // אם הפונקציה כבר החזירה תשובה (למשל 401), לא להחזיר שוב
      if (res.headersSent) return;
        if (eventFilters.title) {
        events = filterTitle(events, eventFilters.title as string);
      }
      if (eventFilters.fromDate) {
        events = filterByFromDate(events, new Date(eventFilters.fromDate as string));
      }
      if (eventFilters.toDate) {
        events = filterByToDate(events, new Date(eventFilters.toDate as string));
      }
      if (eventFilters.mealType) {
        const mealTypes = Array.isArray(eventFilters.mealType)
          ? eventFilters.mealType
          : [eventFilters.mealType];
        events = filterByMealTypes(events, mealTypes as MealType[]);
      }
      // מיון
     switch (eventFilters.sort) {
        case 'name':
        case 'title': // תיקון: תמיכה גם ב-title
          events = sortByname(events);
          break;
        case 'nameDescending':
        case 'titleDescending': // תיקון: תמיכה גם ב-titleDescending
          events = sortBynameDescending(events);
          break;
        case 'date':
          events = sortByDate(events);
          break;
        case 'dateDescending':
          events = sortByDateDescending(events);
          break;
        case 'mealType':
          events = sortByMealType(events);
          break;
        case 'mealTypeDescending':
          events = sortByMealTypeDescending(events);
          break;
        default:
          // לא למיין
          break;
      }
       const total = events.length;
       const start = (page - 1) * pageSize;
       const end = start + pageSize;
       const pagedEvents = events.slice(start, end);
      res.json({ success: true, data: pagedEvents, total });
    } catch (error: any) {
      console.error('Error fetching user events:', error);
      res.status(500).json({ success: false, error: error.message, data: [] });
    }
  },

  // פעולה להוספת אירוע
  createEvent: async (req: Request & { user?: JwtPayload }, res: Response) => {

    const {
      title,
      description,
      location,
      datetime,
      language,
      mealType,
      expectedCount,
      isLimited
    } = req.body;

    // ולידציה דינמית לשדות חובה
    if (!title || !datetime) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: title, datetime, or createdBy'
      });
    }

    // בדיקת ערך לערך מספרי
    if (typeof expectedCount != 'number') {
      return res.status(400).json({
        success: false,
        error: 'The type of expectedCount and actualCount must be a number'
      });
    }

    try {
      const imagePath = req.file ? `/uploads/${req.file.filename}` : null



      //שולפת את האירוע מהבודי
      const event = { ...req.body, createdBy: req.user?.userId, thumbnail: imagePath }

      //שןלחת לפעולה שכתובה בדתה
      const newEvent = await createEvent(event)
      console.log(newEvent)
      // החזירה אירוע חדש אם הפעולה מחזירה תגובה של 200 הצליח
      if (newEvent) {
        //לקחת את הuserId cookies
        const u: Omit<UserEvent, 'id'> = {
          userId: req.user?.userId,
          eventId: newEvent.id,
          role: 'admin',
          joinedAt: new Date()
        }
        await userEventService.createUserEvent(u)
        const response = {
          success: true,
          data: newEvent
        }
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

  // updateEvent: async (req: Request, res: Response) => {
  //   try {
  //     const eventId = req.params.id;
  //     const {
  //       title,
  //       description,
  //       location,
  //       datetime,
  //       language,
  //       mealType,
  //       expectedCount,
  //       isLimited
  //     } = req.body;

  //     if (!title || !datetime) {
  //       return res.status(400).json({
  //         success: false,
  //         error: 'Missing required fields: title or datetime',
  //       });
  //     }

  //     const updatedData = {
  //       title,
  //       description,
  //       location,
  //       datetime,
  //       language,
  //       mealType,
  //       expectedCount,
  //       isLimited,
  //       updatedAt: new Date(),
  //     };

  //     const updatedEvent = await updateEvent(eventId, updatedData);

  //     if (!updatedEvent) {
  //       return res.status(404).json({ success: false, error: 'Event not found or not updated' });
  //     }

  //     return res.status(200).json({ success: true, data: updatedEvent });
  //   } catch (error: any) {
  //     console.error('Update error:', error);
  //     return res.status(500).json({ success: false, error: 'Failed to update event' });
  //   }
  // },

  updateEvent: async (req: Request, res: Response) => {
    const eventId = req.params.id;
    const updates = req.body;
    // const userId = (req as any).user.userId;
    const userId = '04fc1787-e65f-43fc-bed9-4c6902d760ba';
    try {
      const updatedEvent = await updateEvent(eventId, updates, userId);
      const response: EventResponse = { success: true, data: updatedEvent };
      res.json(response);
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

  deleteEvent: async (req: Request, res: Response) => {
    const eventId = req.params.id;
    const userId = (req as any).user.userId;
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
  // getParticipantOfEvent: async (req: Request, res: Response) => {
  //   try {
  //     const eventId = req.params.id
  //     const detailsParticipant = await getParticipantOfEvent(eventId)
  //     console.log(detailsParticipant)
  //     if (!detailsParticipant)
  //       return res.status(400).json({ success: false, error: 'אין משתתפים באירוע שלך' })
  //     return res.status(200).json({ success: true, data: detailsParticipant })
  //   }
  //   catch (error) {
  //     console.log(error)
  //     return res.status(500).json({ success: false, error: 'אירעה שגיאה' })
  //   }
  // },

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

  //שלי
  joinEvent: async (req: Request, res: Response) => {
    try {
      const { userId, token } = req.body;

      if (!userId || !token) {
        return res.status(400).json({ success: false, error: 'Missing token or user' });
      }

      const result = await handleJoinEvent(userId, token);
      return res.status(result.status).json(result.body);

    } catch (err) {
      console.error('Join error:', err);
      return res.status(500).json({ success: false, error: 'Internal server error' });
    }
  }
};