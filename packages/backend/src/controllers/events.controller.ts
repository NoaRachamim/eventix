import { Request, Response } from 'express';
import { getAllEvents, getEventById } from '../services/events.service';
import { EventsResponse, EventResponse } from '@eventix/shared';
import { getEventPreviewHtml } from '../services/events.service';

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
  previewEventHtml: async (req: Request, res: Response) => {
    try {
      const html = await getEventPreviewHtml(req.params.id);
      res.setHeader('Content-Type', 'text/html');
      res.send(html);
    } catch (error: any) {
      res.status(404).send(error.message || 'שגיאה בטעינת האירוע');
    }
  },
};
