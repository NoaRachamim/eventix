import { Request, Response } from 'express';
import { getAllEvents, getEventById } from '../services/events.service';
import { EventResponse, EventsResponse, Event } from '@eventix/shared';

const useDatabase = !!(process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY);

// const mockEvents: Event[] = [
//   {
//     id: '1',
//     title: 'Team Dinner',
//     description: 'Monthly team dinner',
//     location: '123 Main St',
//     datetime: new Date('2024-04-15T19:00:00'),
//     language: 'en',
//     mealType: 'meat',
//     expectedCount: 10,
//     actualCount: 0,
//     createdBy: 'user1',
//     createdAt: new Date(),
//     updatedAt: new Date()
//   }
// ];

export const eventsController = {
    getEvents: async (req: Request, res: Response) => {
        try {
            const events = await getAllEvents();
            const response: EventsResponse = { success: true, data: events };
            res.json(response);
        } catch (error) {
            console.error('Error fetching events:', error);
            // const response: EventsResponse = { success: true, data };
            // res.json(response);
        }
    },

    getEventById: async (req: Request, res: Response) => {
        const { id } = req.params;

        try {
            //   const event = useDatabase
            //     ? await getEventById(id)
            //     : mockEvents.find(e => e.id === id) || null;
            const event = await getEventById(id)
            if (!event) {
                return res.status(404).json({ success: false, error: 'Event not found' });
            }

            const response: EventResponse = { success: true, data: event };
            res.json(response);
        } catch (error) {
            console.error('Error fetching event:', error);
            return res.status(500).json({ success: false, error: 'Internal error' });
        }
    }
};
