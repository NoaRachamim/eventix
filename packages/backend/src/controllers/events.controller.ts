
// import { Request, Response } from 'express';
// import { getEventPreviewHtml } from '../services/events.service';
// // import { getAllEvents, getEventAttendees, getEventById, handleJoinEvent, createEvent, getParticipantOfEvent, updateEvent,deleteEvent } from '../services/events.service';
// import { getAllEvents, getEventAttendees, getEventById, handleJoinEvent, createEvent, getParticipantOfEvent, updateEvent, deleteEvent } from '../services/events.service';
// import { EventsResponse, EventResponse, AttendeesResponse, UserEvent } from '@eventix/shared/src/types';
// import { JwtPayload } from 'jsonwebtoken';
// import { Event } from '@eventix/shared';
// import path from 'path'
// import fs from 'fs'
// import multer from 'multer';
// import { UserEventService } from '../services/event_user.service';
// //import { getAllUsers } from '../services/users.service';


// const userEventService = new UserEventService();

// //הגדרת תקיית יעד לשמירת התמונות
// const uploadDir = path.join(__dirname, '../uploads')
// if (!fs.existsSync(uploadDir)) {
//   fs.mkdirSync(uploadDir)
// }

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => {
//     cb(null, uploadDir)//תקיית לשמירת התמונות
//   },
//   filename: (req, file, cb) => {
//     const uniqueName = `${Date.now()}-${file.originalname}`
//     cb(null, uniqueName)
//   }
// })
// const upload = multer({ storage })

// export const eventsController = {

//   uploadImage: upload.single('images'),


//   getAllEvents: async (req: Request, res: Response) => {
//     try {
//       // קבלת page ו-limit מה-query עם ערכים ברירת מחדל
//       const page = parseInt(req.query.page as string) || 1;
//       const limit = parseInt(req.query.limit as string) || 5;
//       const { data, totalItems, totalPages } = await getAllEvents(page, limit);

//       const response: EventsResponse = {
//         success: true,
//         data: data,
//         totalItems: totalItems,
//         totalPages,
//         currentPage: page
//       };
//       res.json(response);
//     } catch (error: any) {
//       res.json({ success: false, error: error.message, data: [] } as EventsResponse);
//     }
//   },
//   //ברגד שיהיה middleWare מסודר
//   //  getEventById: async (req: Request& { user?: JwtPayload }, res: Response) => {


// // getAllUser: async (req: Request, res: Response) => {
// //   try {
// //     console.log('Fetching all users');
// //     const users = await getAllUsers();
// //     res.status(200).json({ success: true, data: users });
// //   } catch (error: any) {
// //     res.status(500).json({ success: false, error: error.message, data: [] });
// //   }
// // },



//   getEventById: async (req: Request & { user?: JwtPayload }, res: Response) => {
    
//     try {
//       //ברגד שיהיה middleWare מסודר
//       const userId = req.user?.userId;
//       const eventId = req.params.id
//       // const userFlag=req.params?.flag? req.params.flag : false
//       const checkAuth = req.query.checkAuth !== 'false';

//       //שולחים לפעולה של חיפש אירוע של משתמש
//       const userEvent = await userEventService.getUserEventByUserId(userId);

//       console.log(userEvent)
//       //מוודא שלמשתמש יש גישה לראות את פרטי האירוע
//       if(checkAuth){
//       if (userEvent.find(x => x.eventId == eventId && x.userId == userId) == null)
//         return res.status(404).json({ success: false, error: 'you dont have access to see this event' });
//     }
//       //שולחת לפעולה של הדתה לקבל את פרטי האירוע
//       const event = await getEventById(req.params.id);
//       console.log(event)
//       if (!event) {
//         return res.status(404).json({ success: false, error: 'Event not found' });
//       }
//       const response: EventResponse = { success: true, data: event };
//       res.json(response);
//     } catch (error: any) {
//       res.status(500).json({ success: false, error: error.message });
//     }
//   },
//   previewEventHtml: async (req: Request, res: Response) => {
//     try {
//       const html = await getEventPreviewHtml(req.params.id);
//       res.setHeader('Content-Type', 'text/html');
//       res.send(html);
//     } catch (error: any) {
//       res.status(404).send(error.message || 'שגיאה בטעינת האירוע');
//     }
//   },


//   // פעולה להוספת אירוע
//   createEvent: async (req: Request & { user?: JwtPayload }, res: Response) => {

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

//     // ולידציה דינמית לשדות חובה
//     if (!title || !datetime) {
//       return res.status(400).json({
//         success: false,
//         error: 'Missing required fields: title, datetime, or createdBy'
//       });
//     }

//     // בדיקת ערך לערך מספרי
//     if (typeof expectedCount != 'number') {
//       return res.status(400).json({
//         success: false,
//         error: 'The type of expectedCount and actualCount must be a number'
//       });
//     }

//     try {
//       const imagePath = req.file ? `/uploads/${req.file.filename}` : null



//       //שולפת את האירוע מהבודי
//       const event = { ...req.body, createdBy: req.user?.userId, thumbnail: imagePath }

//       //שןלחת לפעולה שכתובה בדתה
//       const newEvent = await createEvent(event)
//       console.log(newEvent)
//       // החזירה אירוע חדש אם הפעולה מחזירה תגובה של 200 הצליח
//       if (newEvent) {
//         //לקחת את הuserId cookies
//         const u: Omit<UserEvent, 'id'> = {
//           userId: req.user?.userId,
//           eventId: newEvent.id,
//           role: 'admin',
//           joinedAt: new Date()
//         }
//         await userEventService.createUserEvent(u)
//         const response = {
//           success: true,
//           data: newEvent
//         }
//         return res.status(200).json(response)
//       }
//       //אחרת מחזירה שגיאה
//       else {
//         const response = {
//           success: false,
//           error: 'you dont enter a new event',
//         };
//         return res.status(404).json(response);
//       }
//     }
//     //במקרה שלא
//     catch (error) {
//       console.error('Error fetching event:', error);
//       const response = {
//         success: false,
//         error: 'you dont enter a new event',
//       };
//       return res.status(404).json(response);
//     }
//   },
//   getParticipantOfEvent: async (req: Request, res: Response) => {
//     try {
//       const eventId = req.params.id
//       const detailsParticipant = await getParticipantOfEvent(eventId)
//       console.log(detailsParticipant)
//       if (!detailsParticipant)
//         return res.status(400).json({ success: false, error: 'אין משתתפים באירוע שלך' })
//       return res.status(200).json({ success: true, data: detailsParticipant })
//     }
//     catch (error) {
//       console.log(error)
//       return res.status(500).json({ success: false, error: 'אירעה שגיאה' })
//     }
//   },

//   // updateEvent: async (req: Request, res: Response) => {
//   //   try {
//   //     const eventId = req.params.id;
//   //     const {
//   //       title,
//   //       description,
//   //       location,
//   //       datetime,
//   //       language,
//   //       mealType,
//   //       expectedCount,
//   //       isLimited
//   //     } = req.body;

//   //     if (!title || !datetime) {
//   //       return res.status(400).json({
//   //         success: false,
//   //         error: 'Missing required fields: title or datetime',
//   //       });
//   //     }

//   //     const updatedData = {
//   //       title,
//   //       description,
//   //       location,
//   //       datetime,
//   //       language,
//   //       mealType,
//   //       expectedCount,
//   //       isLimited,
//   //       updatedAt: new Date(),
//   //     };

//   //     const updatedEvent = await updateEvent(eventId, updatedData);

//   //     if (!updatedEvent) {
//   //       return res.status(404).json({ success: false, error: 'Event not found or not updated' });
//   //     }

//   //     return res.status(200).json({ success: true, data: updatedEvent });
//   //   } catch (error: any) {
//   //     console.error('Update error:', error);
//   //     return res.status(500).json({ success: false, error: 'Failed to update event' });
//   //   }
//   // },

//   updateEvent: async (req: Request, res: Response) => {
//     const eventId = req.params.id;
//     const updates = req.body;
//     // const userId = (req as any).user.userId;
//     const userId = '04fc1787-e65f-43fc-bed9-4c6902d760ba';
//     try {
//       const updatedEvent = await updateEvent(eventId, updates, userId);
//       const response: EventResponse = { success: true, data: updatedEvent };
//       res.json(response);
//     } catch (error: any) {
//       if (error.message === 'Event not found') {
//         return res.status(404).json({ success: false, error: 'Event not found' });
//       }
//       if (error.message.startsWith('Permission denied')) {
//         return res.status(403).json({ success: false, error: error.message });
//       }
//       res.status(500).json({ success: false, error: error.message });
//     }
//   },

//   deleteEvent: async (req: Request, res: Response) => {
//     const eventId = req.params.id;
//     const userId = (req as any).user.userId;
//     try {
//       await deleteEvent(eventId, userId);
//       res.status(204).send();
//     } catch (error: any) {
//       if (error.message === 'Event not found') {
//         return res.status(404).json({ success: false, error: 'Event not found' });
//       }
//       if (error.message.startsWith('Permission denied')) {
//         return res.status(403).json({ success: false, error: error.message });
//       }
//       res.status(500).json({ success: false, error: error.message });
//     }
//   },
//   // getParticipantOfEvent: async (req: Request, res: Response) => {
//   //   try {
//   //     const eventId = req.params.id
//   //     const detailsParticipant = await getParticipantOfEvent(eventId)
//   //     console.log(detailsParticipant)
//   //     if (!detailsParticipant)
//   //       return res.status(400).json({ success: false, error: 'אין משתתפים באירוע שלך' })
//   //     return res.status(200).json({ success: true, data: detailsParticipant })
//   //   }
//   //   catch (error) {
//   //     console.log(error)
//   //     return res.status(500).json({ success: false, error: 'אירעה שגיאה' })
//   //   }
//   // },

//   getEventAttendees: async (req: Request, res: Response) => {
//     try {
//       const { eventId } = req.params;
//       const attendees = await getEventAttendees(eventId);
//       const response: AttendeesResponse = { success: true, data: attendees };
//       res.json(response);
//     } catch (error: any) {
//       res.status(500).json({ success: false, error: error.message, data: [] } as AttendeesResponse);
//     }
//   },

//   //שלי
//   joinEvent: async (req: Request, res: Response) => {
//     try {
//       const { userId, token } = req.body;

//       if (!userId || !token) {
//         return res.status(400).json({ success: false, error: 'Missing token or user' });
//       }

//       const result = await handleJoinEvent(userId, token);
//       return res.status(result.status).json(result.body);

//     } catch (err) {
//       console.error('Join error:', err);
//       return res.status(500).json({ success: false, error: 'Internal server error' });
//     }
//   }
// };
import { Request, Response } from 'express';
import { getEventPreviewHtml } from '../services/events.service';
import { getAllEvents, getEventAttendees, getEventById, handleJoinEvent, createEvent, getParticipantOfEvent, updateEvent, deleteEvent } from '../services/events.service';
import { EventsResponse, EventResponse, AttendeesResponse, UserEvent } from '@eventix/shared/src/types';
import { JwtPayload } from 'jsonwebtoken';
import { UserEventService } from '../services/event_user.service';
//import { getAllUsers } from '../services/users.service';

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
      // const userId = req.user?.userId;
      const userId = '04fc1787-e65f-43fc-bed9-4c6902d760ba'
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
  previewEventHtml: async (req: Request, res: Response) => {
    try {
      const html = await getEventPreviewHtml(req.params.id);
      res.setHeader('Content-Type', 'text/html');
      res.send(html);
    } catch (error: any) {
      res.status(404).send(error.message || 'שגיאה בטעינת האירוע');
    }
  },
  //  createEvent: async (req: Request& { user?: JwtPayload }, res: Response) => {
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
    // בדיקת ערך לערך מספרי
    if (typeof expectedCount != 'number') {
      return res.status(400).json({
        success: false,
        error: 'Expected count must be a number',
      });
    }
    try {
      //שולפת את האירוע מהבודי
      // createdBy req.user?.userId,
      const event = { ...req.body, createdBy: '04fc1787-e65f-43fc-bed9-4c6902d760ba' }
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
    try {
      const eventId = req.params.id;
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
      if (!title || !datetime) {
        return res.status(400).json({
          success: false,
          error: 'Missing required fields: title or datetime',
        });
      }
      const updatedData = {
        title,
        description,
        location,
        datetime,
        language,
        mealType,
        expectedCount,
        isLimited,
        updatedAt: new Date(),
      };
      const updatedEvent = await updateEvent(eventId, updatedData);
      if (!updatedEvent) {
        return res.status(404).json({ success: false, error: 'Event not found or not updated' });
      }
      return res.status(200).json({ success: true, data: updatedEvent });
    } catch (error: any) {
      console.error('Update error:', error);
      return res.status(500).json({ success: false, error: 'Failed to update event' });
    }
  },
  // updateEvent: async (req: Request, res: Response) => {
  //   const eventId = req.params.id;
  //   const updates = req.body;
  //   const userId = (req as any).user.userId;
  //   //  const userId='1ca62447-e5e3-4188-b18d-1a3373bd9100';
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
  //אפרת עזאני
  joinEvent: async (req: Request &{user?:JwtPayload}, res: Response) => {
    try {
      const token  = req.body;
      const userId = req.user?.userId;
      console.log("userId",userId);
      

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


