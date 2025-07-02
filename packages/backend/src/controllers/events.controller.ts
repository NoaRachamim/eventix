import { Request, Response } from 'express';
import { getAllEvents, getEventById, handleJoinEvent } from '../services/events.service';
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
  
  //שלי
 joinEvent: async(req: Request, res: Response) =>{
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
