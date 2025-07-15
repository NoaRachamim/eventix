import cron from 'node-cron';
import { sendReminderEmails } from '../services/reminderService';

export function setupReminderCronJob() {
    console.log('[🕒] הגדרת משימת קרון לשליחת תזכורות...');
    
  cron.schedule('*/10 * * * *', async () => {
    console.log('[📧] בדיקת תזכורות...');

    try {
      await sendReminderEmails();
      console.log('[✅] סיום שליחת תזכורות');
    } catch (error) {
      console.error('[❌] שגיאה בשליחת תזכורות:', error);
    }
  });
}
