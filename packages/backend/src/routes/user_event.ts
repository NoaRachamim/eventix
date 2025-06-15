// import { Router } from 'express';
// import { Event, EventsResponse, EventResponse, UserEvent } from '@eventix/shared';
// import { databaseService } from '../services/database';

// const router = Router();
// const mockEvents: UserEvent[] = [
//   ];

//   // Determine if we should use database or mock data
// const useDatabase = !!(process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY);

// // GET /api/events - Get all events
// router.get('/', async (req, res) => {
//   try {
//     let user_by_events: UserEvent[];

//     if (useDatabase) {
//       user_by_events = await databaseService.getAllEvents();
//     // } else {
//       console.log('Using mock data - database not configured');
//       user_by_events = mockEvents;
//     }

//     const response: EventsResponse = {
//       success: true,
//       data: events
//     };
//     res.json(response);
//   } catch (error) {
//     console.error('Error fetching events:', error);

//     // Fallback to mock data if database fails
//     const response: EventsResponse = {
//       success: true,
//       data: mockEvents
//     };
//     res.json(response);
//   }
// });import { Router } from 'express';
import { Event, EventsResponse, EventResponse, UserEvent } from '@eventix/shared';
import { databaseService } from '../services/database';

const router = Router();
const mockEvents: UserEvent[] = [
  ];

  // Determine if we should use database or mock data
const useDatabase = !!(process.env.SUPABASE_URL && process.env.SUPABASE_ANON_KEY);

// GET /api/events - Get all events
router.get('/', async (req, res) => {
  try {
    let user_by_events: UserEvent[];

    if (useDatabase) {
      user_by_events = await databaseService.getAllEvents();
    } else {
      console.log('Using mock data - database not configured');
      user_by_events = mockEvents;
    }

    const response: EventsResponse = {
      success: true,
      data: events
    };
    res.json(response);
  } catch (error) {
    console.error('Error fetching events:', error);

    // Fallback to mock data if database fails
    const response: EventsResponse = {
      success: true,
      data: mockEvents
    };
    res.json(response);
  }
});