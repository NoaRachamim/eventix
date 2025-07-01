import { Request, Response } from 'express';
import { EventService } from '../services/events.service';
import { EventsResponse, EventResponse } from '@eventix/shared';
import { UserEventService } from '../services/event_user.service';
import { UserEvent } from '@eventix/shared';
import { JwtPayload } from 'jsonwebtoken';

const eventService = new EventService();
const userEventService = new UserEventService();

export const eventsController = {
  getAllEvents: async (req: Request, res: Response) => {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 5;

      const { data, totalItems, totalPages } = await eventService.getAllEvents(page, limit);

      const response: EventsResponse = {
        success: true,
        data,
        totalItems,
        totalPages,
        currentPage: page,
      };
      res.json(response);
    } catch (error: any) {
      res.json({ success: false, error: error.message, data: [] } as EventsResponse);
    }
  },

  getEventById: async (req: Request & { user?: JwtPayload }, res: Response) => {
    try {
      const userId = '04fc1787-e65f-43fc-bed9-4c6902d760ba';
      const eventId = req.params.id;

      const userEvent = await userEventService.getUserEventByUserId(userId);
      if (!userEvent.find(x => x.eventId === eventId && x.userId === userId)) {
        return res.status(404).json({ success: false, error: 'You don’t have access to this event' });
      }

      const event = await eventService.getEventById(eventId);
      if (!event) {
        return res.status(404).json({ success: false, error: 'Event not found' });
      }

      const response: EventResponse = { success: true, data: event };
      res.json(response);
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  createEvent: async (req: Request, res: Response) => {
    const {
      title,
      description,
      location,
      datetime,
      language,
      mealType,
      expectedCount,
    } = req.body;

    if (!title || !datetime) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: title, datetime',
      });
    }

    if (typeof expectedCount !== 'number') {
      return res.status(400).json({
        success: false,
        error: 'Expected count must be a number',
      });
    }

    try {
      const event = { ...req.body, createdBy: '04fc1787-e65f-43fc-bed9-4c6902d760ba' };

      const newEvent = await eventService.createEvent(event);
      if (newEvent) {
        const u: Omit<UserEvent, 'id'> = {
          userId: '04fc1787-e65f-43fc-bed9-4c6902d760ba',
          eventId: newEvent.id,
          role: 'admin',
          joinedAt: new Date(),
        };
        await userEventService.createUserEvent(u);

        return res.status(200).json({ success: true, data: newEvent });
      } else {
        return res.status(404).json({ success: false, error: 'Failed to create event' });
      }
    } catch (error) {
      console.error('Error:', error);
      return res.status(500).json({ success: false, error: 'Internal server error' });
    }
  },

  getParticipantOfEvent: async (req: Request, res: Response) => {
    try {
      const eventId = req.params.id;
      const detailsParticipant = await eventService.getParticipantOfEvent(eventId);

      if (!detailsParticipant)
        return res.status(400).json({ success: false, error: 'אין משתתפים באירוע שלך' });

      return res.status(200).json({ success: true, data: detailsParticipant });
    } catch (error) {
      console.error(error);
      return res.status(500).json({ success: false, error: 'אירעה שגיאה' });
    }
  },

  updateEvent: async (req: Request, res: Response) => {
    try {
      const eventId = req.params.id;
      const {
        title,
        description,
        location,
        datetime,
        language,
        mealType,
        expectedCount,
        isLimited
      } = req.body;

      if (!title || !datetime) {
        return res.status(400).json({
          success: false,
          error: 'Missing required fields: title or datetime',
        });
      }

      const updatedData = {
        title,
        description,
        location,
        datetime,
        language,
        mealType,
        expectedCount,
        isLimited,
        updatedAt: new Date(),
      };

      const updatedEvent = await eventService.updateEvent(eventId, updatedData);

      if (!updatedEvent) {
        return res.status(404).json({ success: false, error: 'Event not found or not updated' });
      }

      return res.status(200).json({ success: true, data: updatedEvent });
    } catch (error: any) {
      console.error('Update error:', error);
      return res.status(500).json({ success: false, error: 'Failed to update event' });
    }
  }
};

