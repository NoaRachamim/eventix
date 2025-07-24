//  import React, { useState, useEffect } from 'react';
// import axios from 'axios';
//  import { useTranslation } from 'react-i18next';
// import { BaseResponse } from '@eventix/shared';

// interface MonthlyActiveUsersResponse extends BaseResponse {
//   data: {
//     year: number;
//     month: number;
//     message?: string;
//     totalMonthlyActiveUsers: number;
//   };
// }

// const MonthlyActiveUsersCard = () => {
//   // הוספת טיפוס מפורש כדי למנוע שגיאות TypeScript
//   const { t }: { t: (key: string) => string } = useTranslation();

//   const [monthlyActiveUsers, setMonthlyActiveUsers] = useState<number | null>(null);
//   const [loading, setLoading] = useState<boolean>(true);
//   const [error, setError] = useState<string | null>(null);

//   useEffect(() => {
//     const fetchMonthlyActiveUsers = async () => {
//       setLoading(true);
//       setError(null);
//       try {
//         const currentDate = new Date();
//         const year = currentDate.getFullYear();
//         const month = currentDate.getMonth() + 1;

//         const backendUrl = process.env.REACT_APP_BACKEND_URL;

//         if (!backendUrl) {
//           console.error("REACT_APP_BACKEND_URL is not defined in .env.local");
//           setError("Configuration error: Backend URL not set.");
//           setLoading(false);
//           return;
//         }

//         const response = await axios.get<MonthlyActiveUsersResponse>(
//           `${backendUrl}/api/user-activity/overall-monthly-active-users`,
//           {
//             params: { year, month },
//             withCredentials: true,
//           }
//         );

//         if (response.data && response.data.success) {
//           setMonthlyActiveUsers(response.data.data.totalMonthlyActiveUsers);
//         } else {
//           setError(
//             response.data.error ||
//               response.data.data?.message ||
//               t('common.failedToFetchData')
//           );
//         }
//       } catch (err: any) {
//         console.error('Error fetching monthly active users:', err);
//         setError(
//           err.response?.data?.error ||
//             err.response?.data?.message ||
//             err.message ||
//             t('common.unexpectedError')
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchMonthlyActiveUsers();
//   }, [t]);

//   return (
//     <div
//       className="
//         bg-white
//         border border-gray-200
//         rounded-lg
//         shadow-lg
//         transition-transform duration-300 ease-in-out
//         max-w-xs w-full
//         hover:scale-105
//       "
//     >
//       <div className="bg-gray-50 border-b border-gray-200 rounded-t-lg p-4">
//         <h5 className="m-0 text-xl font-semibold text-gray-600">
//           {t('MonthlyActiveUsersCard.title')}
//         </h5>
//       </div>
//       <div className="p-6">
//         <div className="flex items-center">
//         <div className="text-4xl text-green-600 mr-4">👤</div>
//           {loading ? (
//             <h4 className="m-0 text-3xl font-bold text-gray-700">
//               {t('common.loading')}...
//             </h4>
//           ) : error ? (
//             <h4 className="m-0 text-xl font-bold text-red-600">
//               {t('common.error')}: {error}
//             </h4>
//           ) : (
//             <h4 className="m-4 text-3xl font-bold text-gray-800">
//               {monthlyActiveUsers !== null
//                 ? monthlyActiveUsers
//                 : t('common.noData')}
//             </h4>
//           )}
//         </div>
//         <p className="m-0 text-base text-gray-700 mt-0">
//           {t('MonthlyActiveUsersCard.description')}
//         </p>
//       </div>
//     </div>
//   );
// };

// export default MonthlyActiveUsersCard;
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useTranslation } from 'react-i18next';
import { BaseResponse } from '@eventix/shared';
import CardWrapper from './CardWrapper';

interface MonthlyActiveUsersResponse extends BaseResponse {
  data: {
    year: number;
    month: number;
    message?: string;
    totalMonthlyActiveUsers: number;
  };
}

const MonthlyActiveUsersCard = () => {
  const { t }: { t: (key: string) => string } = useTranslation();

  const [monthlyActiveUsers, setMonthlyActiveUsers] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const currentDate = new Date();
        const year = currentDate.getFullYear();
        const month = currentDate.getMonth() + 1;

        const backendUrl = process.env.REACT_APP_BACKEND_URL;
        if (!backendUrl) throw new Error("Missing backend URL");

        const response = await axios.get<MonthlyActiveUsersResponse>(
          `${backendUrl}/api/user-activity/overall-monthly-active-users`,
          { params: { year, month }, withCredentials: true }
        );

        if (response.data?.success) {
          setMonthlyActiveUsers(response.data.data.totalMonthlyActiveUsers);
        } else {
          setError(response.data.error || response.data.data?.message || t('common.failedToFetchData'));
        }
      } catch (err: any) {
        setError(err.message || t('common.unexpectedError'));
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [t]);

  return (
    <CardWrapper
      title={t('MonthlyActiveUsersCard.title')}
      icon={<span className="text-4xl text-green-600">👤</span>}
      value={
        loading ? (
          <span className="text-3xl font-bold text-gray-700">
            {t('common.loading')}...
          </span>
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
