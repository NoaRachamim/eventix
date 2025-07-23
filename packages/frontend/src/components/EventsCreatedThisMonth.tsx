import React, { useEffect, useState } from 'react';
import { ChartBarIcon } from '@heroicons/react/24/outline'; // אייקון גרף
import { getEventsCreatedThisMonth } from '../services/eventsService';
import { useTranslation } from 'react-i18next';
import { CursorArrowRaysIcon } from '@heroicons/react/24/outline';


const EventsCreatedThisMonthAnalytics = () => {
    const [eventCount, setEventCount] = useState<number | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const { t }: { t: (key: string) => string } = useTranslation();
  
    useEffect(() => {
      const fetchData = async () => {
        setLoading(true);
        setError(null);
        try {
          const response = await getEventsCreatedThisMonth(); 
          setEventCount(response.eventsCreatedThisMonth);  {/* כאן אנחנו שולפים את המפתח */}
        } catch (err: any) {
          console.error('Error fetching events:', err);
          setError(err.response?.data?.error || err.message || 'An unexpected error occurred.');
        } finally {
          setLoading(false);
        }
      };
  
      fetchData();
    }, []);
  
    return (
    //   <div className="bg-gray-100 h-screen grid place-items-center">
    //     <div>
    //       <div className="flex justify-center ">
    //         {/* הכרטיס למידע נוסף (אם צריך) */}
    //       </div>
    //       <div
    //         className="bg-white border border-gray-200 rounded-lg shadow-lg transition-transform duration-300 ease-in-out max-w-xs w-full hover:scale-105"
    //       >
    //         <div className="bg-gray-50 border-b border-gray-200 rounded-t-lg p-4">
    //           <h5 className="m-0 text-xl font-semibold text-gray-600">אירועים שנוצרו</h5>
    //         </div>
    //         <div className="p-6">
    //           <div className="flex items-center">
    //             <CursorArrowRaysIcon className="text-4xl text-green-600 mr-10" /> {/* אייקון גרף */}
    //             {loading ? (
    //               <h4 className="m-0 text-3xl font-bold text-gray-700">
    //                 {t('common.loading')}...
    //               </h4>
    //             ) : error ? (
    //               <h4 className="m-0 text-xl font-bold text-red-600">
    //                 {t('common.error')}: {error}
    //               </h4>
    //             ) : (
    //               <h4 className="m-4 text-3xl font-bold text-gray-800">
    //                 {eventCount !== null ? eventCount : t('common.noData')}
    //               </h4>
    //             )}
    //           </div>
    //           <p className="m-0 text-base text-gray-700 mt-0">מספר האירועים שנוצרו החודש</p>
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    <div className="bg-gray-100 h-screen grid place-items-center">
    <div>
      <div className="flex justify-center mb-8">
        {/* הכרטיס למידע נוסף (אם צריך) */}
      </div>
    <div className="bg-white border border-gray-200 rounded-lg shadow-lg transition-transform duration-300 ease-in-out max-w-xs w-full hover:scale-105">
      <div className="bg-gray-50 border-b border-gray-200 rounded-t-lg p-4">
        <h5 className="m-0 text-xl font-semibold text-gray-600">
          {t('AnalyticsCard.CompletedEventsCard.title')}
        </h5>
      </div>
      <div className="p-6">
        <div className="flex items-center justify-center">
        <CursorArrowRaysIcon className="text-green-600 mr-4" style={{ width: '60px', height: '60px' }}  /> {/* אייקון גרף */}
        {loading ? (
            <h4 className="m-0 text-3xl font-bold text-gray-700">
              {t('common.loading')}...
            </h4>
          ) : error ? (
            <h4 className="m-0 text-xl font-bold text-red-600">{error}</h4>
          ) : (
            <h4 className="m-0 text-3xl font-bold text-gray-800">
              {eventCount !== null ? eventCount : t('common.noData')}
            </h4>
          )}
        </div>
        <p className="m-0 text-base text-gray-700 mt-0">
          {t('AnalyticsCard.CompletedEventsCard.description')}
        </p>
      </div>
    </div>
    </div>
    </div>

    );
  };
  
  export default EventsCreatedThisMonthAnalytics;
  