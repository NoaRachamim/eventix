import { Request, Response } from 'express';
import { getAllEvents, getEventById } from '../services/events.service';
import { EventsResponse, EventResponse, Event, MealType } from '@eventix/shared';
import { error } from 'console';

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

  //my code
  getEventByMealType: async (req: Request, res: Response) => {
    try {
      const { mealType } = req.params;
      let filterEvents: Event[];
      const allEvents = await getAllEvents();
      const validMealTypes: MealType[] = ['meat', 'dairy', 'vegetarian', 'vegan', 'kosher', 'bbq', 'other'];

      if (!validMealTypes.includes(mealType.toLowerCase() as MealType)) {
        return res.status(400).json({ success: false, error: `Invalid meal type: ${mealType}` });
      }
      if (!allEvents || allEvents.length === 0) {
        return res.status(404).json({ success: false, error: 'Events not found' });
      }
      filterEvents = allEvents.filter(event => event.mealType === mealType.toLowerCase());
      if(!filterEvents || filterEvents.length === 0){
        return res.status(404).json({success: false, error:`No events found with the meal type: '${mealType}'` });
      }
      const response: EventsResponse = { success: true, data: filterEvents };
      res.json(response);
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },
  //
};
