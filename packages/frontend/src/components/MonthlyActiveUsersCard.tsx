import React, { useEffect, useState } from 'react';
import { BaseResponse } from '@eventix/shared';
import { useTranslation } from 'react-i18next';
import { FaUser } from 'react-icons/fa';
import CardWrapper from './CardWrapper';
// ✅ ייבוא getRequest מתוך apiService
import { getRequest } from '../services/apiServices';
// ✅ ייבוא supabaseClient
import { supabase } from '../services/supabaseClient'; // וודא שהנתיב נכון
interface MonthlyActiveUsersResponse extends BaseResponse {
  data: {
    year: number;
    month: number;
    message?: string;
    totalMonthlyActiveUsers: number;
  };
}
const PrimaryUserIcon = FaUser as unknown as React.FC<React.SVGProps<SVGSVGElement>>;
const MonthlyActiveUsersCard = () => {
  const { t }: { t: (key: string) => string } = useTranslation();
  const [monthlyActiveUsers, setMonthlyActiveUsers] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  // פונקציה לטעינת נתונים
  const fetchData = async () => {
    setLoading(true);
    setError(null);
    try {
      const currentDate = new Date();
      const year = currentDate.getFullYear();
      const month = currentDate.getMonth() + 1;
      // ✅ השתמש ב-getRequest מתוך apiService
      // זה ישלח את הטוקן ויאפשר טעינה מוצלחת בפעם הראשונה.
      const responseData = await getRequest<MonthlyActiveUsersResponse>(
        `/user-activity/overall-monthly-active-users?year=${year}&month=${month}`
      );
      if (responseData?.success) {
        setMonthlyActiveUsers(responseData.data.totalMonthlyActiveUsers);
      } else {
        setError(responseData.error || responseData.data?.message || t('common.failedToFetchData'));
      }
    } catch (err: any) {
      console.error("Failed to fetch active users:", err);
      // כאן, אם יש שגיאת 401, היא תתרחש רק אם המשתמש ירענן את הדף
      // או ינווט מחדש לקומפוננטה לאחר שהטוקן פג תוקף.
      // הנתונים שהוצגו לפני פקיעת הטוקן יישארו מוצגים.
      setError(err.message || t('common.unexpectedError'));
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    // 1. טעינת נתונים ראשונית
    fetchData();
    // 2. הגדרת ערוץ Realtime ל-Supabase
    // זה החלק שיבטיח שהכרטיסייה לא תציג שגיאה אחרי 15 דקות
    // כי היא תרענן את הנתונים דרך חיבור ה-WebSocket.
    // וודא ששם הטבלה ('user_activity') הוא נכון ושהיא מכילה את הנתונים הרלוונטיים.
    const channel = supabase
      .channel('monthly-active-users-channel') // שם ייחודי לערוץ
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'user_activity' }, // האזנה לשינויים בטבלת user_activity
        (payload) => {
          console.log(':arrows_counterclockwise: שינוי ב-user_activity (Realtime):', payload);
          // כאשר יש שינוי, טען מחדש את הנתונים
          fetchData();
        }
      )
      .subscribe(); // התחבר לערוץ
    // 3. פונקציית ניקוי (cleanup)
    return () => {
      supabase.removeChannel(channel); // הסר את ערוץ ה-WebSocket כאשר הקומפוננטה נעלמת
    };
  }, []); // מערך תלויות ריק - הקוד ירוץ רק פעם אחת כשהקומפוננטה נטענת
  return (
    <CardWrapper
      title={t('MonthlyActiveUsersCard.title')}
      icon={<PrimaryUserIcon className="text-4xl text-green-600" />}
      value={
        loading ? (
          <span className="inline-block w-4 h-4 border-2 border-[#045937] border-t-transparent rounded-full animate-spin" />
        ) : error ? (
          <span className="text-xl font-bold text-red-600">
            {t('common.error')}: {error}
          </span>
        ) : (
          <span className="text-4xl font-bold text-gray-800">
            {monthlyActiveUsers ?? t('common.noData')}
          </span>
        )
      }
      description={t('MonthlyActiveUsersCard.description')}
    />
  );
};
export default MonthlyActiveUsersCard;