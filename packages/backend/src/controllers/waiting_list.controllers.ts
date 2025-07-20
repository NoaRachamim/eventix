import { Request, Response } from 'express';
import {
  getFirstFromWaitingList,
  removeFromWaitingList,
  addUserToEvent,
  getUserById
} from '../services/waiting_list.services';
import { sendMail } from '../services/email.Service';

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

        // הוספת המשתמש לאירוע
        await addUserToEvent(event_id, waitingUser.user_id);

        // שליפת פרטי המשתמש
        const user = await getUserById(waitingUser.user_id);

        // שליחת מייל אם יש אימייל תקין
        if (user?.email) {
          const subject = 'הצטרפתך לאירוע אושרה';
          const text = `שלום ${user.name || ''},\n\nמקומך באירוע התפנה, והצטרפתך אושרה בהצלחה.\nנתראה!`;
          await sendMail(user.email, subject, text);
        }

        res.json({
          success: true,
          message: 'User moved from waiting list to event and email sent'
        });
      } else {
        res.json({
          success: true,
          message: 'No users in waiting list'
        });
      }
    } catch (error: any) {
      console.error('Error handling waiting list:', error);
      res.status(500).json({ success: false, error: error.message });
    }
  }
};
