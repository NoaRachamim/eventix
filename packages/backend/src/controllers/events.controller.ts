import { Request, Response } from 'express';
import { getAllEvents
  , getEventById
  , getUserEventsWithFilter
  , filterTitle
  ,filterByFromDate
  ,filterByToDate
  ,filterByMealTypes, 
  sortByname,
  sortBynameDescending,
  sortByDate,
  sortByDateDescending,
  sortByMealType,
  sortByMealTypeDescending} from '../services/events.service';
import { EventsResponse, EventResponse,MealType } from '@eventix/shared';


export const eventsController = {
  getAllEvents: async (req: Request, res: Response) => {
    try {
      const events = await getAllEvents();
      const response: EventsResponse = { success: true, data: events };
      res.json(response);
    } catch (error: any) {
      res.json({ success: false, error: error.message, data: [] } as EventsResponse);
    }
  },

  getEventById: async (req: Request, res: Response) => {
    try {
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

};
