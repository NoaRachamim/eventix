
import { Request, Response } from 'express';

// import { EventsResponse, EventResponse } from '@eventix/shared';
import { EventsResponse } from '@eventix/shared/src';
import { UserEventService } from '../services/event_user.service';
import { UserEvent } from '@eventix/shared';
import { EventResponse } from '@eventix/shared';
import { error } from 'console';
import { JwtPayload } from 'jsonwebtoken';
import { Event } from '@eventix/shared';
import { createEvent, getAllEvents, getEventById, getParticipantOfEvent } from '../services/events.service';

const userEventService = new UserEventService();

export const eventsController = {
  getAllEvents: async (req: Request, res: Response) => {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 5;

      const { data, totalItems, totalPages } = await getAllEvents(page, limit);

      const response: EventsResponse = {
        success: true,
         data: data ,
         totalItems:totalItems,
         totalPages,
         currentPage:page
       };
      res.json(response);
    } catch (error: any) {
      res.json({ success: false, error: error.message, data: [] } as EventsResponse);
    }
  },

  getEventById: async (req: Request & { user?: JwtPayload }, res: Response) => {
    try {
      const userId = '04fc1787-e65f-43fc-bed9-4c6902d760ba';
      const eventId = req.params.id;

      const userEvent = await userEventService.getUserEventByUserId(userId);

      console.log(userEvent)
      //מוודא שלמשתמש יש גישה לראות את פרטי האירוע
      if  (userEvent.find(x => x.eventId == eventId && x.userId == userId) == null)
        return res.status(404).json({ success: false, error: 'you dont have access to see this event' });
      //שולחת לפעולה של הדתה לקבל את פרטי האירוע
      const event = await getEventById(req.params.id);
      if (!event) {
        return res.status(404).json({ success: false, error: 'Event not found' });
      }

      const response: EventResponse = { success: true, data: event };
      res.json(response);
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  createEvent: async (req: Request, res: Response) => {
    const {
      title,
      description,
      location,
      datetime,
      language,
      mealType,
      expectedCount,
    } = req.body;

    if (!title || !datetime) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: title, datetime',
      });
    }

    if (typeof expectedCount !== 'number') {
      return res.status(400).json({
        success: false,
        error: 'Expected count must be a number',
      });
    }

    try {
      //שולפת את האירוע מהבודי
           // createdBy req.user?.userId,
      const event = {...req.body,  createdBy:'04fc1787-e65f-43fc-bed9-4c6902d760ba'}
  
      //שןלחת לפעולה שכתובה בדתה
      const newEvent = await createEvent(event)
      console.log(newEvent)
      // החזירה אירוע חדש אם הפעולה מחזירה תגובה של 200 הצליח
      if (newEvent) {
        const u: Omit<UserEvent, 'id'> = {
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
  getParticipantOfEvent :async (req: Request, res: Response) => {
  try{
    const eventId=req.params.id
    const detailsParticipant=await getParticipantOfEvent(eventId)
     console.log(detailsParticipant)
    if(!detailsParticipant)
      return res.status(400).json({success:false,error:'אין משתתפים באירוע שלך'})
      return res.status(200).json({success:true,data:detailsParticipant})
  }
  catch(error){
    console.log(error)
      return res.status(500).json({success:false,error:'אירעה שגיאה'})
  }
  }
};

