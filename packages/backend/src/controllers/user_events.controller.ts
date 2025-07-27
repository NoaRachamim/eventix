import { Request, Response } from 'express';
import { UserEventService } from '../services/event_user.service';
import { UserEventResponse, UserEventsResponse } from '@eventix/shared';
import { JwtPayload } from '@supabase/supabase-js';
import { addUserToEvent } from '../services/waiting_list.services'; // הוסף ייבוא זה
import { sendMail } from '../services/email.Service';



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
      console.log("event", event)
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

  removeUserFromEvent: async (req: Request & { user?: JwtPayload }, res: Response) => {
    try {
      const userIdToDelete = req.query.userIdToDelete as string;
      const eventId = req.query.eventId as string;
      const UserId = req.user?.id;
      const currentUserRole = req.user?.role;
      console.log('userIdToDelete:', userIdToDelete);
      console.log('eventId:', eventId);
      const role = await userEventService.checkIfUserIsAdmin(userIdToDelete, eventId);
      let isAllowedToDelete = false;
      if (currentUserRole === 'administrator' && !role) {
        isAllowedToDelete = true;
      } else if (UserId === userIdToDelete && !role) {
        isAllowedToDelete = true;
      } else if (role && UserId !== userIdToDelete) {
        isAllowedToDelete = true;
      }
      if (!isAllowedToDelete) {
        return res.json({ success: false });
      }
      await userEventService.removeUserFromEvents(userIdToDelete, eventId);
      console.log('User removed from event successfully');
      return res.json({ success: true }); // שימי לב שתיקנתי מ־false ל־true כאן
    } catch (error: any) {
      console.log(error);
      res.status(500).json({ success: false, error: error.message });
    }
  }


};




