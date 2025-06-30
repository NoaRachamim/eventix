import { Request, Response } from 'express';
import { getAllEvents, getEventById, getUserEventsWithFilter } from '../services/events.service';
import { EventsResponse, EventResponse } from '@eventix/shared';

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
      const events = await getUserEventsWithFilter(
        req,
        res,
        page,
        pageSize,
        eventFilters
      );

      // אם הפונקציה כבר החזירה תשובה (למשל 401), לא להחזיר שוב
      if (res.headersSent) return;

      res.json({ success: true, data: events });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message, data: [] });
    }
  },

};
