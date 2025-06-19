import { Request, Response } from 'express';
import { deleteEvent, getAllEvents, getEventById, updateEvent } from '../services/events.service';
import { EventsResponse, EventResponse } from '@eventix/shared';


export const eventsController = {
  getAllEvents: async (req: Request, res: Response) => {
    try {
      const events = await getAllEvents();
      const response: EventsResponse = { success: true, data: events };
      res.json(response);
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message, data: [] } as EventsResponse);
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
    const userId = req.user?.id;

    try {
      // שלוף את האירוע מה-DB
      const event = await getEventById(eventId);

      if (!event) {
        return res.status(404).json({ message: 'Event not found' });
      }

      if (event.createdBy.toString() !== userId) {
        return res.status(403).json({ message: 'Permission denied: You are not the organizer' });
      }

      const allowedUpdates = ['title', 'description', 'location', 'datetime', 'language', 'expectedCount', 'actualCount'];
      const isValidUpdate = Object.keys(updates).every(update => allowedUpdates.includes(update));

      if (!isValidUpdate) {
        return res.status(400).json({ message: 'Invalid updates' });
      }

      // עדכון האירוע במסד הנתונים
      const updatedEvent = await updateEvent( eventId, updates );

      return res.status(200).json(updatedEvent);
    } catch (error: any) {

      return res.status(500).json({
       
        
        message: 'Server error',
        error: error?.message || String(error)
      });
    }
  },
  // events.controller.ts
deleteEvent: async (req: Request, res: Response) => {
  const eventId = req.params.id;
  const userId = req.user?.id as string;
  try {
    await deleteEvent(eventId, userId);
    // קריאה לפונקצייה ששולחת מייל 
    return res.status(204).send(); // אין תוכן, האירוע נמחק
  } catch (error: any) {
    if (error.message === 'Event not found') {
      return res.status(404).json({ message: 'Event not found' });
    }
    if (error.message.startsWith('Permission denied')) {
      return res.status(403).json({ message: error.message });
    }
    return res.status(500).json({ message: 'Server error' });
  }
}
  
};