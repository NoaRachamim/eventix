import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaCalendarWeek } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';

const PlansIcon = FaCalendarWeek as React.FC<React.SVGProps<SVGSVGElement>>;

interface PlansResponse {
  count: number;
}

const PlansThisWeekCard: React.FC = () => {
  const [count, setCount] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { t } = useTranslation();

  useEffect(() => {
    const fetchPlansCount = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await axios.get<PlansResponse>('/api/statistics/plans-this-week', {
          withCredentials: true,
        });
        setCount(response.data.count);
      } catch (err: any) {
        console.error('Error fetching plans count:', err);
        setError(err.response?.data?.error || err.message || 'שגיאה לא צפויה.');
      } finally {
        setLoading(false);
      }
    };

    fetchPlansCount();
  }, []);

  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center p-4">
      <div className="bg-white border border-gray-200 rounded-lg shadow-lg max-w-xs w-full hover:scale-105 transition-transform duration-300 ease-in-out">
        <div className="bg-gray-50 border-b border-gray-200 rounded-t-lg p-4">
        
        </div>
      </div>
    </div>
  );
};

export default PlansThisWeekCard;
