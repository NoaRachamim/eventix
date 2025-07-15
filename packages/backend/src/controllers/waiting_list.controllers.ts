import { Request, Response } from 'express';
import { getFirstFromWaitingList, removeFromWaitingList, addUserToEvent } 
from '../services/waiting_list.services';


// פונקציה שמופעלת אחרי שמחקו משתמש מאירוע
export const waitingListController = {
  handleUserRemoved: async (req: Request, res: Response) => {
    const { event_id } = req.body;
    try {
      // שליפת הראשון ברשימת המתנה
      const waitingUser = await getFirstFromWaitingList(event_id);
      if (waitingUser) {
        // הסרה מרשימת המתנה
        await removeFromWaitingList(waitingUser.id);
        // זימון פונקציה להוספת המשתמש לאירוע (לא ממומש כאן)
        await addUserToEvent(event_id, waitingUser.user_id);
        res.json({ success: true, message: 
          'User moved from waiting list to event (add not implemented)' });
      } else {
        res.json({ success: true, message: 'No users in waiting list' });
      }
    } catch (error: any) {
      console.error('Error handling waiting list:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  }
};