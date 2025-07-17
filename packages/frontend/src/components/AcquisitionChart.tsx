// import { useState, useEffect } from 'react';
// import { useTranslation } from 'react-i18next';
// import ReactApexChart from 'react-apexcharts';
// import { ApexOptions } from 'apexcharts';
// // אפשר להתקין react-responsive אם רוצים: npm i react-responsive
// import { useMediaQuery } from 'react-responsive'; 

// import { apiService } from '../services/apiServices';

// type RawEntry = {
//   month: string;
//   app_name: string;
//   active_users: number;
// };

// type SeriesEntry = {
//   name: string;
//   data: number[];
// };

// export default function AcquisitionChart() {
//   const { t }: { t: (key: string) => string } = useTranslation();

//   // מצב לסידרת הנתונים של הגרף (אפליקציות + מספר משתמשים פעילים)
//   const [series, setSeries] = useState<SeriesEntry[]>([]);

//   // קטגוריות ציר X (החודשים)
//   const [categories, setCategories] = useState<string[]>([]);

//   // מצב טעינה
//   const [loading, setLoading] = useState(true);

//   // בדיקה אם המסך קטן (לדוגמה מתחת ל-768 פיקסלים)
//   const isMobile = useMediaQuery({ maxWidth: 767 });

//   useEffect(() => {
//     async function fetchData() {
//       try {
//         // בקשת נתונים מ-API
//         const res = await apiService.get<RawEntry[]>('/user-activity/analytics/user-acquisition');

//         if (res.data.length < 2) {
//           // אם אין מספיק נתונים, משתמשים בנתוני דמו
//           setCategories(['2025-02', '2025-03', '2025-04', '2025-05', '2025-06', '2025-07']);
//           setSeries([
//             { name: 'Shabat', data: [1, 2, 2, 3, 4, 2] },
//             { name: 'MealTrain', data: [3, 4, 3, 5, 2, 1] },
//             { name: 'Events', data: [2, 3, 5, 4, 3, 1] },
//           ]);
//         } else {
//           // המרת הנתונים הגולמיים לפורמט שמתאים לגרף
//           const formatted = formatChartData(res.data);
//           setCategories(formatted.categories);
//           setSeries(formatted.series);
//         }
//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     }
//     fetchData();
//   }, []);

//   // פונקציה שממירה נתונים גולמיים למבנה גרף
//   function formatChartData(raw: RawEntry[]): { categories: string[]; series: SeriesEntry[] } {
//     const monthSet = new Set<string>();
//     const dataMap: { [appName: string]: { [month: string]: number } } = {};

//     raw.forEach(({ month, app_name, active_users }) => {
//       monthSet.add(month);
//       if (!dataMap[app_name]) dataMap[app_name] = {};
//       dataMap[app_name][month] = active_users;
//     });

//     const sortedMonths = Array.from(monthSet).sort();

//     // יוצר מערך של סדרות עם נתוני משתמשים לפי חודש
//     const series: SeriesEntry[] = Object.entries(dataMap).map(([app, data]) => ({
//       name: app,
//       data: sortedMonths.map((month) => data[month] ?? 0),
//     }));

//     return { categories: sortedMonths, series };
//   }

//   // הגדרות הגרף
//   const options: ApexOptions = {
//     chart: {
//       type: 'line',
//       zoom: { enabled: true },
//       toolbar: {
//         show: true,
//         tools: {
//           // הסרת האייקון של היד (pan tool)
//           pan: false,
//           // ניתן להשאיר את כל השאר (download, zoom, reset)
//           download: true,
//           zoom: true,
//           zoomin: true,
//           zoomout: true,
//           reset: true,
//         },
//       },
//     },
//     title: {
//       text: t('chart_title') || 'Acquisition Chart', // תרגום הכותרת
//       align: 'center',
//     },
//     stroke: {
//       width: 3,
//       curve: 'smooth',
//     },
//     tooltip: {
//       shared: true,
//       intersect: false,
//       theme: 'light',
//     },
//     legend: {
//       position: 'bottom',
//       fontSize: isMobile ? '12px' : '14px', // גודל פונטים קטן יותר במובייל
//       itemMargin: {
//         horizontal: isMobile ? 5 : 10, // ריווח בין פריטי האגדה מותאם למובייל
//       },
//     },
//     xaxis: {
//       categories,
//       labels: {
//         rotate: isMobile ? -45 : 0, // סיבוב תוויות הציר במובייל כדי שלא יחתכו
//         style: {
//           fontSize: isMobile ? '10px' : '12px',
//         },
//       },
//       tickAmount: isMobile ? 5 : undefined, // פחות נקודות ציון במובייל
//     },
//     yaxis: {
//       title: {
//         text: t('yaxis_active_users') || 'Active Users', // תרגום כותרת ציר Y
//       },
//       labels: {
//         style: {
//           fontSize: isMobile ? '10px' : '12px',
//         },
//       },
//     },
//     colors: ['#008FFB', '#00E396', '#FEB019', '#FF4560', '#775DD0'],
//     grid: {
//       padding: {
//         left: isMobile ? 0 : 20,
//         right: isMobile ? 0 : 20,
//       },
//     },
//   };

//   return (
//     <div className="bg-white rounded-2xl shadow-md p-6 max-w-5xl mx-auto">
//       <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
//         {t('chart_title') || 'Acquisition Chart'}
//       </h2>

//       {loading ? (
//         <div className="flex justify-center py-10">
//           <span className="loading loading-spinner loading-lg" />
//         </div>
//       ) : (
//         // מתן גובה שונה לפי מסך
//         <ReactApexChart
//           options={options}
//           series={series}
//           type="line"
//           height={isMobile ? 300 : 400} // גבוה פחות במובייל כדי למנוע חיתוך
//           width="100%" // רוחב מלא
//         />
//       )}
//     </div>
//   );
// }
// import { useState, useEffect } from 'react';
// import { useTranslation } from 'react-i18next';
// import ReactApexChart from 'react-apexcharts';
// import { ApexOptions } from 'apexcharts';
// import { useMediaQuery } from 'react-responsive';
// import { apiService } from '../services/apiServices';

// type RawEntry = {
//   month: string;
//   app_name: string;
//   active_users: number;
// };

// type SeriesEntry = {
//   name: string;
//   data: number[];
// };

// export default function AcquisitionChart() {
//   const { t }: { t: (key: string) => string } = useTranslation();

//   const [series, setSeries] = useState<SeriesEntry[]>([]);
//   const [categories, setCategories] = useState<string[]>([]);
//   const [loading, setLoading] = useState(true);
//   const isMobile = useMediaQuery({ maxWidth: 767 });

//   useEffect(() => {
//     async function fetchData() {
//       try {
//         const res = await apiService.get<RawEntry[]>('/user-activity/analytics/user-acquisition');

//         const formatted = formatChartData(res.data);
//         setCategories(formatted.categories);
//         setSeries(formatted.series);
//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     }
//     fetchData();
//   }, []);

//   function formatChartData(raw: RawEntry[]): { categories: string[]; series: SeriesEntry[] } {
//     const monthSet = new Set<string>();
//     const dataMap: { [appName: string]: { [month: string]: number } } = {};

//     raw.forEach(({ month, app_name, active_users }) => {
//       monthSet.add(month);
//       if (!dataMap[app_name]) dataMap[app_name] = {};
//       dataMap[app_name][month] = active_users;
//     });

//     const sortedMonths = Array.from(monthSet).sort();

//     const series: SeriesEntry[] = Object.entries(dataMap).map(([app, data]) => ({
//       name: app,
//       data: sortedMonths.map((month) => data[month] ?? 0),
//     }));

//     return { categories: sortedMonths, series };
//   }

//   const options: ApexOptions = {
//     chart: {
//       type: 'line',
//       zoom: { enabled: true },
//       toolbar: {
//         show: true,
//         tools: {
//           pan: false,
//           download: true,
//           zoom: true,
//           zoomin: true,
//           zoomout: true,
//           reset: true,
//         },
//       },
//     },
//     title: {
//       text: t('chart_title') || 'Acquisition Chart',
//       align: 'center',
//     },
//     stroke: {
//       width: 3,
//       curve: 'smooth',
//     },
//     tooltip: {
//       shared: true,
//       intersect: false,
//       theme: 'light',
//     },
//     legend: {
//       position: 'bottom',
//       fontSize: isMobile ? '12px' : '14px',
//       itemMargin: {
//         horizontal: isMobile ? 5 : 10,
//       },
//     },
//     xaxis: {
//       categories,
//       labels: {
//         rotate: isMobile ? -45 : 0,
//         style: {
//           fontSize: isMobile ? '10px' : '12px',
//         },
//       },
//       tickAmount: isMobile ? 5 : undefined,
//     },
//     yaxis: {
//       title: {
//         text: t('yaxis_active_users') || 'Active Users',
//       },
//       labels: {
//         style: {
//           fontSize: isMobile ? '10px' : '12px',
//         },
//       },
//     },
//     colors: ['#008FFB', '#00E396', '#FEB019', '#FF4560', '#775DD0'],
//     grid: {
//       padding: {
//         left: isMobile ? 0 : 20,
//         right: isMobile ? 0 : 20,
//       },
//     },
//   };

//   const hasData = categories.length > 0 && series.length > 0;

//   return (
//     <div className="bg-white rounded-2xl shadow-md p-6 max-w-5xl mx-auto">
//       <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
//         {t('chart_title') || 'Acquisition Chart'}
//       </h2>

//       {loading ? (
//         <div className="flex justify-center py-10">
//           <span className="loading loading-spinner loading-lg" />
//         </div>
//       ) : hasData ? (
//         <div style={{ overflowX: isMobile ? 'auto' : 'visible' }}>
//           <div style={{ minWidth: isMobile ? '600px' : '100%' }}>
//             <ReactApexChart
//               options={options}
//               series={series}
//               type="line"
//               height={isMobile ? 300 : 400}
//               width="100%"
//             />
//           </div>
//         </div>
//       ) : (
//         <div className="text-center text-gray-500 py-10">
//           {t('no_data_available') || 'אין נתונים להצגה.'}
//         </div>
//       )}
//     </div>
//   );
// }

import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import ReactApexChart from 'react-apexcharts';
import { ApexOptions } from 'apexcharts';
import { useMediaQuery } from 'react-responsive';
import { apiService } from '../services/apiServices';

type RawEntry = {
  month: string;
  app_name: string;
  active_users: number;
};

type SeriesEntry = {
  name: string;
  data: number[];
};

export default function AcquisitionChart() {
  const { t }: { t: (key: string) => string } = useTranslation();
  const [series, setSeries] = useState<SeriesEntry[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const isMobile = useMediaQuery({ maxWidth: 767 });

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await apiService.get<RawEntry[]>('/user-activity/analytics/user-acquisition');
        console.log('📊 Raw acquisition data from API:', res.data);
        const formatted = formatChartData(res.data);
        setCategories(formatted.categories);
        setSeries(formatted.series);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  function formatChartData(raw: RawEntry[]): { categories: string[]; series: SeriesEntry[] } {
    const dataMap: { [appName: string]: { [month: string]: number } } = {};
    const monthSet = new Set<string>();

    raw.forEach(({ month, app_name, active_users }) => {
      monthSet.add(month);
      if (!dataMap[app_name]) dataMap[app_name] = {};
      dataMap[app_name][month] = active_users;
    });

    const sortedMonths = Array.from(monthSet).sort(); // YYYY-MM

    if (sortedMonths.length === 0) return { categories: [], series: [] };

    const first = sortedMonths[0];
    const last = sortedMonths[sortedMonths.length - 1];
    const allMonths = getMonthRange(first, last);

    const series: SeriesEntry[] = Object.entries(dataMap).map(([app, data]) => ({
      name: app,
      data: allMonths.map((month) => data[month] ?? 0),
    }));

    return { categories: allMonths, series };
  }

  function getMonthRange(start: string, end: string): string[] {
    const result: string[] = [];
    const [startY, startM] = start.split('-').map(Number);
    const [endY, endM] = end.split('-').map(Number);

    let y = startY;
    let m = startM;

    while (y < endY || (y === endY && m <= endM)) {
      result.push(`${y}-${String(m).padStart(2, '0')}`);
      m++;
      if (m > 12) {
        m = 1;
        y++;
      }
    }

    return result;
  }

  const isSinglePoint = categories.length === 1;

  const options: ApexOptions = {
    chart: {
      type: 'line',
      zoom: { enabled: !isSinglePoint },
      toolbar: { show: !isSinglePoint },
    },
    // title: {
    //   text: t('chart_title') || 'Acquisition Chart',
    //   align: 'center',
    // },
    stroke: {
      width: isSinglePoint ? 0 : 3,
      curve: 'smooth',
    },
    markers: {
      size: isSinglePoint ? 6 : 4,
      strokeWidth: isSinglePoint ? 2 : 1,
      hover: { sizeOffset: 2 },
    },
    tooltip: {
      shared: true,
      intersect: false,
      theme: 'light',
    },
    legend: {
      position: 'bottom',
      fontSize: isMobile ? '12px' : '14px',
      itemMargin: {
        horizontal: isMobile ? 5 : 10,
      },
    },
    xaxis: {
      categories,
      labels: {
        rotate: isMobile ? -45 : 0,
        style: {
          fontSize: isMobile ? '10px' : '12px',
        },
      },
      tickAmount: isMobile ? 5 : undefined,
    },
    yaxis: {
      title: {
        text: t('yaxis_active_users') || 'Active Users',
      },
      labels: {
        style: {
          fontSize: isMobile ? '10px' : '12px',
        },
      },
    },
    colors: ['#008FFB', '#00E396', '#FEB019', '#FF4560', '#775DD0'],
    grid: {
      padding: {
        left: isMobile ? 0 : 20,
        right: isMobile ? 0 : 20,
      },
    },
  };

  const hasData = categories.length > 0 && series.length > 0;

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
        {t('chart_title') || 'Acquisition Chart'}
      </h2>

      {loading ? (
        <div className="flex justify-center py-10">
          <span className="loading loading-spinner loading-lg" />
        </div>
      ) : hasData ? (
        <div style={{ overflowX: isMobile ? 'auto' : 'visible' }}>
          <div style={{ minWidth: isMobile ? '600px' : '100%' }}>
            <ReactApexChart
              options={options}
              series={series}
              type="line"
              height={isMobile ? 300 : 400}
              width="100%"
            />
          </div>
        </div>
      ) : (
        <div className="text-center text-gray-500 py-10">
          {t('no_data_available') || 'אין נתונים להצגה.'}
        </div>
      )}
    </div>
  );
}
// import { useState, useEffect } from 'react';
// import { useTranslation } from 'react-i18next';
// import ReactApexChart from 'react-apexcharts';
// import { ApexOptions } from 'apexcharts';
// import { useMediaQuery } from 'react-responsive';

// type RawEntry = {
//   month: string;
//   app_name: string;
//   active_users: number;
// };

// type SeriesEntry = {
//   name: string;
//   data: number[];
// };

// export default function AcquisitionChart() {
//   const { t }: { t: (key: string) => string } = useTranslation();
//   const [series, setSeries] = useState<SeriesEntry[]>([]);
//   const [categories, setCategories] = useState<string[]>([]);
//   const [loading, setLoading] = useState(true);
//   const isMobile = useMediaQuery({ maxWidth: 767 });

//   useEffect(() => {
//     async function fetchData() {
//       try {
//         const dummyData: RawEntry[] = [
//           { month: '2024-01', app_name: 'שבת אירועים', active_users: 150 },
//           { month: '2024-01', app_name: 'רכבת', active_users: 200 },
//           { month: '2024-01', app_name: 'ארוחות', active_users: 100 },
//           { month: '2024-02', app_name: 'שבת אירועים', active_users: 170 },
//           { month: '2024-02', app_name: 'רכבת', active_users: 210 },
//           { month: '2024-02', app_name: 'ארוחות', active_users: 120 },
//           { month: '2024-03', app_name: 'שבת אירועים', active_users: 160 },
//           { month: '2024-03', app_name: 'רכבת', active_users: 190 },
//           { month: '2024-03', app_name: 'ארוחות', active_users: 130 },
//           { month: '2024-04', app_name: 'שבת אירועים', active_users: 180 },
//           { month: '2024-04', app_name: 'רכבת', active_users: 220 },
//           { month: '2024-04', app_name: 'ארוחות', active_users: 140 },
//           { month: '2024-05', app_name: 'שבת אירועים', active_users: 190 },
//           { month: '2024-05', app_name: 'רכבת', active_users: 230 },
//           { month: '2024-05', app_name: 'ארוחות', active_users: 150 },
//           { month: '2024-06', app_name: 'שבת אירועים', active_users: 200 },
//           { month: '2024-06', app_name: 'רכבת', active_users: 240 },
//           { month: '2024-06', app_name: 'ארוחות', active_users: 160 },
//         ];

//         const formatted = formatChartData(dummyData);
//         setCategories(formatted.categories);
//         setSeries(formatted.series);
//       } catch (err) {
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     }

//     fetchData();
//   }, []);

//   function formatChartData(raw: RawEntry[]): { categories: string[]; series: SeriesEntry[] } {
//     const dataMap: { [appName: string]: { [month: string]: number } } = {};
//     const monthSet = new Set<string>();

//     raw.forEach(({ month, app_name, active_users }) => {
//       monthSet.add(month);
//       if (!dataMap[app_name]) dataMap[app_name] = {};
//       dataMap[app_name][month] = active_users;
//     });

//     const sortedMonths = Array.from(monthSet).sort(); // YYYY-MM

//     if (sortedMonths.length === 0) return { categories: [], series: [] };

//     const first = sortedMonths[0];
//     const last = sortedMonths[sortedMonths.length - 1];
//     const allMonths = getMonthRange(first, last);

//     const series: SeriesEntry[] = Object.entries(dataMap).map(([app, data]) => ({
//       name: app,
//       data: allMonths.map((month) => data[month] ?? 0),
//     }));

//     return { categories: allMonths, series };
//   }

//   function getMonthRange(start: string, end: string): string[] {
//     const result: string[] = [];
//     const [startY, startM] = start.split('-').map(Number);
//     const [endY, endM] = end.split('-').map(Number);

//     let y = startY;
//     let m = startM;

//     while (y < endY || (y === endY && m <= endM)) {
//       result.push(`${y}-${String(m).padStart(2, '0')}`);
//       m++;
//       if (m > 12) {
//         m = 1;
//         y++;
//       }
//     }

//     return result;
//   }

//   const isSinglePoint = categories.length === 1;

//   const options: ApexOptions = {
//     chart: {
//       type: 'line',
//       zoom: { enabled: !isSinglePoint },
//       toolbar: { show: !isSinglePoint },
//     },
//     // title: {
//     //   text: t('chart_title') || 'Acquisition Chart',
//     //   align: 'center',
//     // },
//     stroke: {
//       width: isSinglePoint ? 0 : 3,
//       curve: 'smooth',
//     },
//     markers: {
//       size: isSinglePoint ? 6 : 4,
//       strokeWidth: isSinglePoint ? 2 : 1,
//       hover: { sizeOffset: 2 },
//     },
//     tooltip: {
//       shared: true,
//       intersect: false,
//       theme: 'light',
//     },
//     legend: {
//       position: 'bottom',
//       fontSize: isMobile ? '12px' : '14px',
//       itemMargin: {
//         horizontal: isMobile ? 5 : 10,
//       },
//     },
//     xaxis: {
//       categories,
//       labels: {
//         rotate: isMobile ? -45 : 0,
//         style: {
//           fontSize: isMobile ? '10px' : '12px',
//         },
//       },
//       tickAmount: isMobile ? 5 : undefined,
//     },
//     yaxis: {
//       title: {
//         text: t('yaxis_active_users') || 'משתמשים פעילים',
//       },
//       labels: {
//         style: {
//           fontSize: isMobile ? '10px' : '12px',
//         },
//       },
//     },
//     colors: ['#008FFB', '#00E396', '#FEB019'],
//     grid: {
//       padding: {
//         left: isMobile ? 0 : 20,
//         right: isMobile ? 0 : 20,
//       },
//     },
//   };

//   const hasData = categories.length > 0 && series.length > 0;

//   return (
//     <div className="bg-white rounded-2xl shadow-md p-6 max-w-5xl mx-auto">
//       <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
//         {t('chart_title') || 'Acquisition Chart'}
//       </h2>

//       {loading ? (
//         <div className="flex justify-center py-10">
//           <span className="loading loading-spinner loading-lg" />
//         </div>
//       ) : hasData ? (
//         <div style={{ overflowX: isMobile ? 'auto' : 'visible' }}>
//           <div style={{ minWidth: isMobile ? '600px' : '100%' }}>
//             <ReactApexChart
//               options={options}
//               series={series}
//               type="line"
//               height={isMobile ? 300 : 400}
//               width="100%"
//             />
//           </div>
//         </div>
//       ) : (
//         <div className="text-center text-gray-500 py-10">
//           {t('no_data_available') || 'אין נתונים להצגה.'}
//         </div>
//       )}
//     </div>
//   );
// }
