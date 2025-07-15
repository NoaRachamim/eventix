//user_events.controller
import { Request, Response } from 'express';
import { UserEventService } from '../services/event_user.service';
import { UserEventResponse, UserEventsResponse } from '@eventix/shared';
import { JwtPayload } from '@supabase/supabase-js';
import { addUserToEvent } from '../services/waiting_list.services'; // הוסף ייבוא זה
import { sendMail } from '../services/Email.service';
import { log } from 'util';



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

  // מחיקת משתמש מאירוע עם הרשאות ושליחת מייל למנהל שמנסה למחוק את עצמו
  removeUserFromEvent: async (req: Request & { user?: JwtPayload }, res: Response) => {
    // בדיקה אם המשתמש מחובר
    console.log('req.user', req.user);
    
    if (!req.user) {
      return res.status(401).json({ success: false, error: 'Unauthorized' });
    }
    try {
      const { userIdToDelete, eventId } = req.body; // userId = המשתמש למחיקה
    //  const {  eventId } = req.body;
     
      // const UserId = req.user?.userId; // מזהה המשתמש המחובר
      const UserId=req.user?.id; // מזהה המשתמש המחובר
      const currentUserRole = req.user?.role; // תפקיד המשתמש המחובר (admin/user)
      const currentUserEmail = req.user?.email; // אימייל המשתמש המחובר

      // מנהל לא יכול למחוק את עצמו - שלח מייל והחזר שגיאה
      if (currentUserRole === 'admin' && UserId === userIdToDelete) {
        if (currentUserEmail) {
          // זימון בלבד של פונקציית שליחת המייל
          await sendMail(
            currentUserEmail,
            'ניסיון למחוק את עצמך כמנהל',
            'מנהל יקר, לא ניתן למחוק את עצמך מהאירוע.'
          );
        }
        console.log('Error removing user from event:');
        return res.status(403).json({
           success: false, error: 'Admin cannot remove themselves. Notification sent.' });
      }

      // משתמש רגיל יכול למחוק רק את עצמו
      if (currentUserRole !== 'admin' && UserId!== userIdToDelete) {
        return res.status(403).json({ success: false, error: 'Unauthorized action' });
      }

      // מחיקה בפועל
        await userEventService.removeUserFromEvents(userIdToDelete, eventId);
        await addUserToEvent(eventId, userIdToDelete); // הוסף את השורה הזו
         const emailResult = await sendMail(userIdToDelete, 'הצטרפת לאירוע', 'ברוך הבא לאירוע שלנו!');
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ success: false, error: error.message });
    }
  },
};
  

 

