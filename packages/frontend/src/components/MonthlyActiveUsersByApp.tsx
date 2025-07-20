// import { ApexOptions } from 'apexcharts';
// import { useEffect, useState } from 'react';
// import ReactApexChart from 'react-apexcharts';
// import { useMediaQuery } from 'react-responsive';
// import { toast } from 'react-toastify';
// import { fetchMonthlyActiveUsersByApp } from '../services/userActivityService';

// type ActiveUsers = {
//   [appName: string]: number;
// };

// const MonthlyActiveUsersByApp = () => {
//   const [activeUsers, setActiveUsers] = useState<ActiveUsers>({});
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);
//   const isMobile = useMediaQuery({ maxWidth: 767 });

//   const fetchMonthlyActiveUsers = async () => {
//     setLoading(true);
//     setError(null);

//     try {
//       const response = await fetchMonthlyActiveUsersByApp();
//       if (!response) {
//         throw new Error('No response from API');
//       }
//       setActiveUsers(response);
//     } catch (error: any) {
//       setError(error.message);
//       toast.error('Failed to fetch data: ' + error.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchMonthlyActiveUsers();
//   }, []);

//   if (loading) return <div>Loading...</div>;

//   if (error) return <div>Error: {error}</div>;

//   const dataForChart = Object.keys(activeUsers).map((app) => ({
//     app_name: app,
//     active_users: activeUsers[app],
//   }));

//   // צבעים שונים לכל עמודה
//   const colors = [
//     '#008FFB', '#00E396', '#FEB019', '#FF4560', '#775DD0', 
//     '#FF6347', '#3CB371', '#8A2BE2', '#7FFF00', '#D2691E'
//   ];

//   const options: ApexOptions = {
//     chart: {
//       type: 'bar',
//       height: 400,
//       zoom: { enabled: true },
//       toolbar: { show: true },
//     },
//     plotOptions: {
//       bar: {
//         borderRadius: 6,
//         horizontal: false,
//         columnWidth: '50%',
//       },
//     },
//     xaxis: {
//       categories: dataForChart.map((item) => item.app_name),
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
//         text: 'Active Users',
//       },
//       labels: {
//         style: {
//           fontSize: isMobile ? '10px' : '12px',
//         },
//       },
//     },
//     colors: colors.slice(0, dataForChart.length), // מבטח שהצבעים יותאמו למספר העמודות
//     grid: {
//       padding: {
//         left: isMobile ? 0 : 20,
//         right: isMobile ? 0 : 20,
//       },
//     },
//     tooltip: {
//       shared: true,
//       intersect: false,
//     },
//     legend: {
//       position: 'bottom',
//       fontSize: isMobile ? '12px' : '14px',
//       itemMargin: {
//         horizontal: isMobile ? 5 : 10,
//       },
//     },
//     // title: {
//     //   text: 'מספר המשתמשים הפעילים החודש לכל אפליקציה', // כותרת בעברית
//     //   align: 'center',
//     //   style: {
//     //     fontSize: '18px',
//     //     fontWeight: 'bold',
//     //     color: '#333',
//     //   },
//     // },
//   };

//   const series = [
//     {
//       name: 'Active Users',
//       data: dataForChart.map((item) => item.active_users),
//     },
//   ];

//   return (
//     <div className="bg-white rounded-2xl shadow-md p-6 max-w-5xl mx-auto">
//       <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
//         מספר המשתמשים הפעילים החודש לכל אפליקציה
//       </h2>

//       <div style={{ minWidth: '600px', maxWidth: '100%' }}>
//         <ReactApexChart options={options} series={series} type="bar" height={400} width="100%" />
//       </div>
//     </div>
//   );
// };

// export default MonthlyActiveUsersByApp;

import { ApexOptions } from 'apexcharts';
import { useRef, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { useMediaQuery } from 'react-responsive';

type ActiveUsers = {
  [appName: string]: number;
};

export default function MonthlyActiveUsersByApp() {
  const isMobile = useMediaQuery({ maxWidth: 767 });
  const chartRef = useRef<any>(null);

  // 🔢 Dummy data in the structure you mentioned
  const [activeUsers] = useState<ActiveUsers>({
    Shabat: 5,
    MealTrain: 10,
    Events: 7,
    Calendar: 3,
  });

  const dataForChart = Object.keys(activeUsers).map((app) => ({
    app_name: app,
    active_users: activeUsers[app],
  }));

  const colors = ['#008FFB', '#00E396', '#FEB019', '#FF4560', '#775DD0'];

  const options: ApexOptions = {
    chart: {
      type: 'bar',
      zoom: { enabled: true },
      toolbar: { show: false },
    },
    plotOptions: {
      bar: {
        borderRadius: 6,
        horizontal: false,
        columnWidth: '50%',
      },
    },
    xaxis: {
      categories: dataForChart.map((item) => item.app_name),
      labels: {
        rotate: isMobile ? -45 : 0,
        style: { fontSize: isMobile ? '10px' : '12px' },
      },
    },
    yaxis: {
      title: { text: 'Active Users' },
      labels: {
        style: { fontSize: isMobile ? '10px' : '12px' },
      },
    },
    colors: colors.slice(0, dataForChart.length),
    grid: {
      padding: { left: isMobile ? 0 : 20, right: isMobile ? 0 : 20 },
    },
    tooltip: { shared: true, intersect: false },
    legend: {
      position: 'bottom',
      fontSize: isMobile ? '12px' : '14px',
      itemMargin: { horizontal: isMobile ? 5 : 10 },
    },
  };

  const series = [
    {
      name: 'Active Users',
      data: dataForChart.map((item) => item.active_users),
    },
  ];

  // Toolbar actions
  const handleReset = () => chartRef.current?.chart?.resetZoom?.();
  const handleZoomIn = () => chartRef.current?.chart?.zoomIn?.();
  const handleZoomOut = () => chartRef.current?.chart?.zoomOut?.();
  const handleDownload = () => {
    const chart = chartRef.current?.chart;
    if (chart?.dataURI) {
      chart.dataURI().then((uri: { imgURI: string }) => {
        const link = document.createElement('a');
        link.href = uri.imgURI;
        link.download = 'chart.png';
        link.click();
      });
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-4 sm:p-6 max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-4 sm:mb-6">
        <h2 className="text-xl sm:text-2xl font-bold text-gray-800 text-center w-full">
          Monthly Active Users by App (Demo)
        </h2>

        <div className="relative sm:hidden">
          <button
            className="text-gray-600 px-2 py-1 text-xl"
            onClick={() => {
              const menu = document.getElementById('dropdown-menu');
              if (menu) menu.classList.toggle('hidden');
            }}
          >
            ⋮
          </button>
          <div
            id="dropdown-menu"
            className="hidden absolute right-0 mt-2 w-44 bg-white border rounded shadow z-10 text-sm"
          >
            <button onClick={handleReset} className="w-full px-4 py-2 hover:bg-gray-100 text-left">🔄 Reset Zoom</button>
            <button onClick={handleZoomIn} className="w-full px-4 py-2 hover:bg-gray-100 text-left">➕ Zoom In</button>
            <button onClick={handleZoomOut} className="w-full px-4 py-2 hover:bg-gray-100 text-left">➖ Zoom Out</button>
            <button onClick={handleDownload} className="w-full px-4 py-2 hover:bg-gray-100 text-left">⬇️ Download PNG</button>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[420px]">
          <ReactApexChart
            ref={chartRef}
            options={options}
            series={series}
            type="bar"
            height={400}
          />
        </div>
      </div>
    </div>
  );
}
