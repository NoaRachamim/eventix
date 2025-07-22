import { supabase } from './database.service';
import moment from 'moment';

export const statisticsService = {
  getPlansCountForThisWeek: async (): Promise<number> => {
    // תחילת השבוע - יום ראשון בשעה 00:00
    const startOfWeek = moment().startOf('week').startOf('day').format('YYYY-MM-DD');

    // סוף השבוע - יום שבת בשעה 23:59:59
    const endOfWeek = moment().endOf('week').endOf('day').format('YYYY-MM-DD');

    // לתיקון השוואה ב- date ללא שעות, מוסיפים יום אחד ל-endOfWeek ומשתמשים ב- lt (פחות מ)
    const adjustedEndOfWeek = moment(endOfWeek).add(1, 'day').format('YYYY-MM-DD');

    const { count, error } = await supabase
      .from('plans')
      .select('id', { count: 'exact', head: true })
      .gte('date', startOfWeek)
      .lt('date', adjustedEndOfWeek);  // פחות מיום ראשון הבא

    if (error) {
      console.error('Error counting plans for this week:', error.message);
      throw new Error('Failed to count plans for this week');
    }

    return  count ? count+1 : 0;
  },
};
