// import React, { useEffect, useState } from 'react';
// import { getShabbatList } from '../../services/shabbatService';
// import { ShabbatDataForFrontend } from '@eventix/shared';
// import { useNavigate } from 'react-router-dom';


// const ShabbatMainScreen = () => {
//   const [shabbatList, setShabbatList] = useState<ShabbatDataForFrontend[]>([]);
//   const [loading, setLoading] = useState(true);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const data = await getShabbatList();
//         console.log(data);
//         // הגנה: אם לא מערך - נכניס מערך ריק
//         setShabbatList(Array.isArray(data) ? data : []);
//       } catch (error) {
//         console.error('שגיאת בקרת נתונים', error);
//         setShabbatList([]); // גם במקרה של שגיאה - לשים מערך ריק
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchData();
//   }, []);

//   if (loading) return <p>טוען נתונים....</p>;

//   return (
//     <div className="bg-gray-100 min-h-screen">
//       <header className="bg-white px-5 py-4 border-b sticky top-0 z-10 flex justify-between items-center">
//         <h1 className="text-xl font-semibold text-gray-800">שבת Planning</h1>

//         {/* כפתור פרופיל שבת */}
//         <button
//           onClick={() => navigate('/shabbat-profile')}
//           className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-100 text-indigo-700 font-medium text-sm shadow hover:bg-indigo-200 transition"
//         >
//           <span role="img" aria-label="profile">👥</span>
//           פרופיל שבת
//         </button>
//       </header>


//       <div className="p-4 space-y-6">
//         {shabbatList.map((shabbat, index) => (
//           <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden">
//             <div className="px-5 py-4 border-b">
//               <div className="text-base font-semibold text-gray-800">{shabbat.dateEnglish}</div>
//               <div className="text-sm text-gray-600 font-serif">{shabbat.dateHebrew}</div>
//               <div className="text-sm text-blue-600 font-medium">{shabbat.parasha}</div>
//             </div>

//             <div className="px-5 py-3 space-y-4">
//               {shabbat.locations.map((loc, idx) => (
//                 <div
//                   key={idx}
//                   onClick={() => navigate('/desicion', { state: shabbat })} // כאן מבצעים ניווט
//                   className="flex items-center justify-between border-b last:border-b-0 py-2"
//                 >
//                   <div className="flex items-center gap-3 flex-1">
//                     <div
//                       className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${getIconBg(
//                         loc.type
//                       )} ${getIconColor(loc.type)}`}
//                     >
//                       {getIcon(loc.type)}
//                     </div>
//                     <div>
//                       <div className="text-sm font-medium text-gray-800">{loc.name}</div>
//                       <div className="text-xs text-gray-600">{loc.subtitle}</div>
//                     </div>
//                   </div>

//                   <div className="flex items-center gap-2">
//                     {/* ✅ מספר מגיעים בטוח */}
//                     {loc.confirmedCount > 0 && (
//                       <div
//                         className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-800 font-semibold cursor-default"
//                         title={loc.confirmedNames.join(', ')}
//                       >
//                         {loc.confirmedCount}
//                       </div>
//                     )}

//                     {/* ❓ מספר אולי מגיעים */}
//                     {loc.pendingCount > 0 && (
//                       <div
//                         className="text-xs px-2 py-1 rounded-full bg-yellow-100 text-yellow-800 font-semibold cursor-default"
//                         title={loc.pendingNames.join(', ')}
//                       >
//                         {loc.pendingCount}
//                       </div>
//                     )}
//                     <div
//                       className={`text-xs px-3 py-1 rounded-full font-semibold ${getPeopleCountStyle(
//                         loc.myStatus
//                       )}`}
//                     >
//                       {loc.confirmedCount}
//                     </div>
//                     {loc.myStatus && (
//                       <div
//                         className={`text-xs px-2 py-1 rounded-full uppercase font-semibold ${getMyStatusStyle(
//                           loc.myStatus
//                         )}`}
//                       >
//                         {loc.myStatus}
//                       </div>
//                     )}
//                   </div>
//                 </div>
//               ))}
//             </div>

//             <div className="text-center text-xs text-gray-500 py-2 bg-gray-100">
//               Tap to see details and decide
//             </div>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// };

// // פונקציות עזר
// const getIcon = (type: string) => {
//   switch (type) {
//     case 'home':
//       return '🏠';
//     case 'parents':
//       return '👨‍👩‍👧‍👦';
//     case 'inlaws':
//       return '👰';
//     case 'friends':
//       return '👥';
//     default:
//       return '📍';
//   }
// };

// const getIconBg = (type: string) => {
//   switch (type) {
//     case 'home':
//       return 'bg-blue-100';
//     case 'parents':
//       return 'bg-orange-100';
//     case 'inlaws':
//       return 'bg-purple-100';
//     case 'friends':
//       return 'bg-green-100';
//     default:
//       return 'bg-gray-100';
//   }
// };

// const getIconColor = (type: string) => {
//   switch (type) {
//     case 'home':
//       return 'text-blue-700';
//     case 'parents':
//       return 'text-orange-700';
//     case 'inlaws':
//       return 'text-purple-700';
//     case 'friends':
//       return 'text-green-700';
//     default:
//       return 'text-gray-500';
//   }
// };

// const getPeopleCountStyle = (status: string) => {
//   if (status === 'confirmed') return 'bg-blue-100 text-blue-700';
//   if (status === 'tentative') return 'bg-yellow-100 text-yellow-700';
//   return 'bg-gray-200 text-gray-800';
// };

// // const getMyStatusStyle = (status :string) => {
// //   switch (status) {
// //     case 'Going':
// //       return 'bg-green-100 text-green-800';
// //     case 'Maybe':
// //       return 'bg-yellow-100 text-yellow-800';
// //     case '?':
// //       return 'bg-gray-100 text-gray-600';
// //     default:
// //       return '';
// //   }
// // };
// const getMyStatusStyle = (status: string) => {
//   switch (status.toLowerCase()) {
//     case 'going':
//       return 'bg-green-100 text-green-800';
//     case 'maybe':
//       return 'bg-yellow-100 text-yellow-800';
//     case 'away':
//     default:
//       return 'bg-gray-100 text-gray-600';
//   }
// };


// export default ShabbatMainScreen;

import { ShabbatDataForFrontend } from '@eventix/shared';
import { useEffect, useState } from 'react';
import { useTranslation } from "react-i18next";
import { useNavigate } from 'react-router-dom';
import { Tooltip } from 'react-tooltip';
import { getShabbatList } from '../../services/shabbatService'; // נניח שזו פונקציה שיכולה לקבל offset ו-limit
import { fetchAuthenticatedUser } from '../../services/usersService';


const ShabbatMainScreen = () => {
  const [shabbatList, setShabbatList] = useState<ShabbatDataForFrontend[]>([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getShabbatList();
        console.log(data);
        // הגנה: אם לא מערך - נכניס מערך ריק
        setShabbatList(Array.isArray(data) ? data : []);
      } catch (error) {
        console.error('שגיאת בקרת נתונים', error);
        setShabbatList([]); // גם במקרה של שגיאה - לשים מערך ריק
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p>טוען נתונים....</p>;

  return (
    <div className="bg-gray-100 min-h-screen">
      <header className="bg-white px-5 py-4 border-b sticky top-0 z-10 flex justify-between items-center">
        <h1 className="text-xl font-semibold text-gray-800">שבת Planning</h1>

        {/* כפתור פרופיל שבת */}
        <button
          onClick={() => navigate('/shabbat-profile')}
          className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-indigo-100 text-indigo-700 font-medium text-sm shadow hover:bg-indigo-200 transition"
        >
          <span role="img" aria-label="profile">👥</span>
          פרופיל שבת
        </button>
      </header>


      <div className="p-4 space-y-6">
        {shabbatList.map((shabbat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-md overflow-hidden">
            <div className="px-5 py-4 border-b">
              <div className="text-base font-semibold text-gray-800">{shabbat.dateEnglish}</div>
              <div className="text-sm text-gray-600 font-serif">{shabbat.dateHebrew}</div>
              <div className="text-sm text-blue-600 font-medium">{shabbat.parasha}</div>
            </div>

            <div className="px-5 py-3 space-y-4">
              {shabbat.locations.map((loc, idx) => (
                <div
                  key={idx}
                  onClick={() => navigate('/desicion', { state: shabbat })} // כאן מבצעים ניווט
                  className="flex items-center justify-between border-b last:border-b-0 py-2"
                >
                  <div className="flex items-center gap-3 flex-1">
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center text-lg ${getIconBg(
                        loc.type
                      )} ${getIconColor(loc.type)}`}
                    >
                      {getIcon(loc.type)}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-gray-800">{loc.name}</div>
                      <div className="text-xs text-gray-600">{loc.subtitle}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* ✅ מספר מגיעים בטוח */}
                    {loc.confirmedCount > 0 && (
                      <div
                        className="text-xs px-2 py-1 rounded-full bg-green-100 text-green-800 font-semibold cursor-default"
                        title={loc.confirmedNames.join(', ')}
                      >
                        {loc.confirmedCount}
                      </div>
                    )}

                    {/* ❓ מספר אולי מגיעים */}
                    {loc.pendingCount > 0 && (
                      <div
                        className="text-xs px-2 py-1 rounded-full bg-yellow-100 text-yellow-800 font-semibold cursor-default"
                        title={loc.pendingNames.join(', ')}
                      >
                        {loc.pendingCount}
                      </div>
                    )}
                    <div
                      className={`text-xs px-3 py-1 rounded-full font-semibold ${getPeopleCountStyle(
                        loc.myStatus
                      )}`}
                    >
                      {loc.confirmedCount}
                    </div>
                    {loc.myStatus && (
                      <div
                        className={`text-xs px-2 py-1 rounded-full uppercase font-semibold ${getMyStatusStyle(
                          loc.myStatus
                        )}`}
                      >
                        {loc.myStatus}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center text-xs text-gray-500 py-2 bg-gray-100">
              Tap to see details and decide
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// פונקציות עזר
const getIcon = (type: string) => {
  switch (type) {
    case 'home':
      return '🏠';
    case 'parents':
      return '👨‍👩‍👧‍👦';
    case 'inlaws':
      return '👰';
    case 'friends':
      return '👥';
    default:
      return '📍';
  }
};

const getIconBg = (type: string) => {
  switch (type) {
    case 'home':
      return 'bg-blue-100';
    case 'parents':
      return 'bg-orange-100';
    case 'inlaws':
      return 'bg-purple-100';
    case 'friends':
      return 'bg-green-100';
    default:
      return 'bg-gray-100';
  }
};

const getIconColor = (type: string) => {
  switch (type) {
    case 'home':
      return 'text-blue-700';
    case 'parents':
      return 'text-orange-700';
    case 'inlaws':
      return 'text-purple-700';
    case 'friends':
      return 'text-green-700';
    default:
      return 'text-gray-500';
  }
};

const getPeopleCountStyle = (status: string) => {
  if (status === 'confirmed') return 'bg-blue-100 text-blue-700';
  if (status === 'tentative') return 'bg-yellow-100 text-yellow-700';
  return 'bg-gray-200 text-gray-800';
};

// const getMyStatusStyle = (status :string) => {
//   switch (status) {
//     case 'Going':
//       return 'bg-green-100 text-green-800';
//     case 'Maybe':
//       return 'bg-yellow-100 text-yellow-800';
//     case '?':
//       return 'bg-gray-100 text-gray-600';
//     default:
//       return '';
//   }
// };
const getMyStatusStyle = (status: string) => {
  switch (status.toLowerCase()) {
    case 'going':
      return 'bg-green-100 text-green-800';
    case 'maybe':
      return 'bg-yellow-100 text-yellow-800';
    case 'away':
    default:
      return 'bg-gray-100 text-gray-600';
  }
};


export default ShabbatMainScreen;
