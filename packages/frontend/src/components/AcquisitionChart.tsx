// Import chart components from Recharts
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

// React hooks and translation
import { useEffect, useState } from 'react';
import { apiService } from '../services/apiServices';
import { useTranslation } from 'react-i18next';

// Raw data format returned from the API
type RawEntry = {
  month: string;
  app_name: string;
  active_users: number;
};

// Transformed format used by the chart
type ChartEntry = {
  month: string;
  [appName: string]: number | string;
};

export default function AcquisitionChart() {
  // State to hold formatted chart data
  const [chartData, setChartData] = useState<ChartEntry[]>([]);
  // Loading state to show spinner
  const [loading, setLoading] = useState(true);
  const { t }: { t: (key: string) => string } = useTranslation(); // i18n support

  // Fetch data when the component mounts
  useEffect(() => {
    async function fetchData() {
      try {
        const res = await apiService.get<RawEntry[]>('/user-activity/analytics/user-acquisition');
        setChartData(formatChartData(res.data)); // Format and set the data
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  // Format raw API data into chart-compatible structure
  function formatChartData(raw: RawEntry[]): ChartEntry[] {
    const map: { [month: string]: ChartEntry } = {};
    const appSet = new Set<string>();

    // Group data by month and app name
    raw.forEach(({ month, app_name, active_users }) => {
      appSet.add(app_name);
      if (!map[month]) map[month] = { month };
      map[month][app_name] = active_users;
    });

    // Ensure every app has a value for every month (fill missing with 0)
    for (const month in map) {
      appSet.forEach((app) => {
        if (!(app in map[month])) map[month][app] = 0;
      });
    }

    // Return sorted array of entries by month
    return Object.values(map).sort((a, b) => String(a.month).localeCompare(String(b.month)));
  }

  // Extract unique app names to generate chart lines
  const appNames: string[] = Array.from(
    new Set(chartData.flatMap((entry) => Object.keys(entry).filter((k) => k !== 'month')))
  );

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 max-w-5xl mx-auto">
      {/* Chart title */}
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">{t('chart_title')}</h2>

      {/* Show spinner while loading */}
      {loading ? (
        <div className="flex justify-center py-10">
          <span className="loading loading-spinner loading-lg" />
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={chartData}>
            {/* Grid lines */}
            <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
            {/* X-axis: months */}
            <XAxis dataKey="month" />
            {/* Y-axis: dynamic scale */}
            <YAxis />
            {/* Hover tooltip */}
            <Tooltip />
            {/* Color legend */}
            <Legend />
            {/* One line per app */}
            {appNames.map((name, idx) => (
              <Line
                key={name}
                type="monotone"
                dataKey={name}
                stroke={`hsl(${idx * 45}, 70%, 50%)`}
                strokeWidth={2}
              />
            ))}
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}

// import {
//   LineChart,
//   Line,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Tooltip,
//   Legend,
//   ResponsiveContainer,
// } from 'recharts';

// export default function AcquisitionChart() {
//   const mockData = [
//     { month: '2025-02', shabat: 1, mealTrain: 3, events: 2 },
//     { month: '2025-03', shabat: 2, mealTrain: 4, events: 3 },
//     { month: '2025-04', shabat: 2, mealTrain: 3, events: 5 },
//     { month: '2025-05', shabat: 3, mealTrain: 5, events: 4 },
//     { month: '2025-06', shabat: 4, mealTrain: 2, events: 3 },
//     { month: '2025-07', shabat: 2, mealTrain: 1, events: 1 },
//   ];

//   const appNames = ['shabat', 'mealTrain', 'events'];

//   return (
//     <div className="bg-white rounded-xl shadow p-6 max-w-5xl mx-auto">
//       <h2 className="text-2xl font-bold text-center mb-4">גרף משתמשים לפי אפליקציה</h2>

//       <ResponsiveContainer width="100%" height={400}>
//         <LineChart data={mockData}>
//           <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
//           <XAxis dataKey="month" />
//           <YAxis />
//           <Tooltip />
//           <Legend />
//           {appNames.map((name, idx) => (
//             <Line
//               key={name}
//               type="monotone"
//               dataKey={name}
//               stroke={`hsl(${idx * 45}, 70%, 50%)`}
//               strokeWidth={2}
//               dot={{ r: 4 }}
//               activeDot={{ r: 6 }}
//             />
//           ))}
//         </LineChart>
//       </ResponsiveContainer>
//     </div>
//   );
// }
