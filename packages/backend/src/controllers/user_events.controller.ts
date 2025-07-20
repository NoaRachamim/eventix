import { Request, Response } from 'express';
import { UserEventService } from '../services/event_user.service';
import { UserEventResponse, UserEventsResponse } from '@eventix/shared';
import { JwtPayload } from '@supabase/supabase-js';
import { addUserToEvent } from '../services/waiting_list.services'; // הוסף ייבוא זה
import { sendMail } from '../services/email.Service';


const userEventService = new UserEventService();

export const UserEventsController = {
  // פעולה שמחזירה את כל האירועים שהמשתמש מארגן או משתתף
  getAllUserEvents: async (req: Request, res: Response) => {
    try {
      const events = await userEventService.getAllUser_Events();
      const response: UserEventsResponse = { success: true, data: events };
      res.json(response);
    } catch (error: any) {
      res.json({ success: false, error: error.message, data: [] } as UserEventsResponse);
    }
  },

  getUserEventByUserId: async (req: Request, res: Response) => {
    try {
      const event = await userEventService.getUserEventByUserId(req.params.id);
      if (!event) {
        return res.status(404).json({ success: false, error: 'UserEvent not found' });
      }
      const response: UserEventsResponse = { success: true, data: event };
      res.json(response);
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  createUserEvent: async (req: Request, res: Response) => {
    try {
      const { userId, eventId, role, joinedAt } = req.body;
      if (!userId || !eventId || !role || !joinedAt)
        return res.status(404).json({ success: false, error: 'one of params was wrong' });
      const userEvent = await userEventService.createUserEvent(req.body);
      if (!userEvent)
        return res.status(404).json({ success: false, error: 'cant create user event' });
      const response: UserEventResponse = { success: true, data: userEvent };
      res.json(response);
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },

  removeUserFromEvent: async (req: Request & { user?: JwtPayload }, res: Response) => {
  // if (!req.user) {
  //   return res.status(401).json({ success: false, error: 'Unauthorized' });
  // }

  try {
    const userIdToDelete = req.body.userIdToDelete as string;
    const eventId = req.body.eventId as string;
     const UserId = req.user?.id;
    
     const currentUserRole = req.user?.role;
    
    // const currentUserEmail = req.user?.email;
    const role=await userEventService.checkIfUserIsAdmin(UserId,eventId);

if(currentUserRole==='administrator'&&!role){
  // אם המשתמש הוא מנהל מערכת, מתיר לו למחוק כל משתמש
    await userEventService.removeUserFromEvents(userIdToDelete, eventId);
    return res.json({ success: true });
    }
    // בדיקה אם המשתמש הנוכחי מנסה למחוק את עצמו
    if (UserId === userIdToDelete&&!role) {
       await userEventService.removeUserFromEvents(userIdToDelete, eventId);
      return res.json({ success: true });
    }
    //  בדיקה אם המשתמש הוא מנהל אירוע
    
    if (role&&UserId !== userIdToDelete) {
      // מנהל  יכול למחוק כל משתמש לא את עצמו
      await userEventService.removeUserFromEvents(userIdToDelete, eventId);
      return res.json({ success: true });
    }
     return res.json({ success: false });
  } catch (error: any) {
    console.log(error);
    
    res.status(500).json({ success: false, error: error.message });
  }
}}