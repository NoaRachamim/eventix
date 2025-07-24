import { useEffect, useState } from 'react';
import ReactApexChart from 'react-apexcharts';
import { useTranslation } from 'react-i18next';
import { useMediaQuery } from 'react-responsive';
import { apiService } from '../services/apiServices';

const ApexChart = ReactApexChart as any;

interface MonthlyStat {
  month: number;
  count: number;
}

export default function MonthlyEventChart() {
  const { t } = useTranslation();

  // פונקציית תרגום עם ברירת מחדל, משתמשת ב-"as any" כדי לעקוף את סוג הפרמטרים
  const tFn = (key: string, defaultValue?: string) => {
    const translation = (t as any)(key);
    return translation === key && defaultValue ? defaultValue : translation;
  };

  const [data, setData] = useState<MonthlyStat[]>([]);
  const [loading, setLoading] = useState(true);
  const isMobile = useMediaQuery({ maxWidth: 767 });

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await apiService.get<{ success: boolean; data: MonthlyStat[] }>('/events/stats/monthly-event-creation');
        setData(res.data.data);
      } catch (err) {
        console.error('Error fetching monthly event stats:', err);
      } finally {
        setLoading(false);
      }
    }

    fetchStats();
  }, []);

  const categories = Array.from({ length: 12 }, (_, i) => `${i + 1}`.padStart(2, '0'));
  const counts = Array.from({ length: 12 }, (_, i) => {
    const entry = data.find((item) => item.month === i + 1);
    return entry ? entry.count : 0;
  });

  const options = {
    chart: {
      type: 'line',
      zoom: { enabled: true },
    },
    stroke: {
      curve: 'smooth',
      width: 3,
    },
    markers: {
      size: 4,
    },
    tooltip: {
      shared: true,
      intersect: false,
    },
    xaxis: {
      categories,
      title: {
        text: tFn('month', 'Month'),
      },
      labels: {
        style: {
          fontSize: isMobile ? '10px' : '12px',
        },
      },
    },
    yaxis: {
      title: {
        text: tFn('yaxis_events_created', 'Events Created'),
      },
      labels: {
        style: {
          fontSize: isMobile ? '10px' : '12px',
        },
      },
    },
    colors: ['#FF5733'],
  };

  const series = [
    {
      name: tFn('events', 'Events'),
      data: counts,
    },
  ];

  return (
    <div className="flex justify-center pt-20">
      <div className="bg-white rounded-2xl shadow-md p-6 max-w-5xl w-full mx-auto">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          {tFn('monthly_event_chart', 'Monthly Events Created')}
        </h2>
        {loading ? (
          <div className="flex justify-center py-10">
            <span className="loading loading-spinner loading-lg" />
          </div>
        ) : (
          <ApexChart
            options={options}
            series={series}
            type="line"
            height={isMobile ? 300 : 400}
            width="100%"
          />
        )}
      </div>
    </div>
  );
}
