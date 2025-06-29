

import { Request, Response } from 'express';
import { UserEventService } from '../services/event_user.service';
import { UserEventResponse, UserEventsResponse } from '@eventix/shared';

const userEventService = new UserEventService();
export const UserEventsController = {
  getAllUserEvents: async (req: Request, res: Response) => {
    try {
      const events = await userEventService.getAllUser_Events();
      const response: UserEventsResponse = { success: true, data: events };
      res.json(response);
    } catch (error: any) {
      res.json({ success: false, error: error.message, data: [] } as UserEventsResponse);
    }
  },
//פעולה שמחזירה את כל האירועים שהמשתמש מארגן או משתתף
  getUserEventByUserId: async (req: Request, res: Response) => {
    try {
      const event = await userEventService.getUserEventByUserId(req.params.id);
      if (!event) {
        return res.status(404).json({ success: false, error: 'UserEvent not found' });
      }
      console.log("event",event)
      const response: UserEventsResponse = { success: true, data: event };
      res.json(response);
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },
  createUserEvent: async (req: Request, res: Response) => {
    try {
      const {
        userId,
        eventId,
        role,
        joinedAt,
      } = req.body
      if (!userId || !eventId || !role || !joinedAt)
        return res.status(404).json({ success: false, error: 'one of params was wrong' });
      const userEvent = await userEventService.createUserEvent(req.body)
      if (!userEvent)
        return res.status(404).json({ success: false, error: 'cant create user event' });
      const response: UserEventResponse = { success: true, data: userEvent };
      res.json(response);
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },
  
}
 

