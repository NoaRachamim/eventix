import { Request, Response } from 'express';
import { getAllEvents, getEventById, deleteEvent, updateEvent } from '../services/events.service';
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

  updateEvent: async (req: Request, res: Response) => {
    const eventId = req.params.id;
    const updates = req.body;
    // const userId = (req as any).user?.userId as stri
     const userId='1ca62447-e5e3-4188-b18d-1a3373bd9100';
    try {
      const updatedEvent = await updateEvent(eventId, updates,userId);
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
    // const userId =(req as any) .user?.userId as string;
   const userId='1ca62447-e5e3-4188-b18d-1a3373bd9100'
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
};