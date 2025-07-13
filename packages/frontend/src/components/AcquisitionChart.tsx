import { useEffect, useState } from 'react';
import { apiService } from '../services/apiServices';
// import { LineChart } from '@mui/x-charts/LineChart';
import { Card, CardContent, Typography, CircularProgress } from '@mui/material';

// Raw entry structure as returned from the API
type RawEntry = {
  month: string;
  app_name: string;
  active_users: number;
};

// Chart data structure grouped by month and app name
type ChartEntry = {
  month: string;
  [appName: string]: number | string;
};

export default function AcquisitionChart() {
  const [chartData, setChartData] = useState<ChartEntry[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch data on component mount
  useEffect(() => {
    async function fetchData() {
      try {
        const res = await apiService.get<RawEntry[]>('/user-activity/analytics/user-acquisition');
        const formatted = formatChartData(res.data);
        setChartData(formatted);
      } catch (err) {
        console.error('Error fetching chart data:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchData();
  }, []);

  // Format the raw data into structure usable by the chart
  function formatChartData(rawData: RawEntry[]): ChartEntry[] {
    const map: { [month: string]: ChartEntry } = {};
    const allAppNames = new Set<string>();

    rawData.forEach(({ month, app_name, active_users }) => {
      allAppNames.add(app_name);
      if (!map[month]) {
        map[month] = { month };
      }
      map[month][app_name] = active_users;
    });

    // Fill missing app entries with 0
    for (const month in map) {
      allAppNames.forEach((appName) => {
        if (!(appName in map[month])) {
          map[month][appName] = 0;
        }
      });
    }

    // Sort by month (lexicographically)
    return Object.values(map).sort((a, b) =>
      String(a.month).localeCompare(String(b.month))
    );
  }

  // Extract app names from chart data
  const appNames: string[] = Array.from(
    new Set(chartData.flatMap(entry =>
      Object.keys(entry).filter(key => key !== 'month')
    ))
  );

  return (
    <Card sx={{ p: 4, maxWidth: 900, mx: 'auto' }}>
      <CardContent>
        <Typography variant="h5" fontWeight="bold" mb={2} textAlign="center">
          Active Users by App per Month
        </Typography>

        {loading ? (
          <CircularProgress />
        ) : (
          // <LineChart
          //   height={400}
          //   series={appNames.map((name) => ({
          //     data: chartData.map((row) => row[name] as number),
          //     label: name
          //   }))}
          //   xAxis={[{ scaleType: 'point', data: chartData.map((row) => row.month) }]}
          //   grid={{ horizontal: true }}
          // />
          <></>
        )}
      </CardContent>
    </Card>
  );
}