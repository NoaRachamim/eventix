import { Request, Response } from 'express';
import { getAllEvents, getAllUser, getEventById } from '../services/events.service';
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



getAllUser: async (req: Request, res: Response) => {
  try {
    console.log('Fetching all users');
    const users = await getAllUser();
    res.status(200).json({ success: true, data: users });
  } catch (error: any) {
    res.status(500).json({ success: false, error: error.message, data: [] });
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
}