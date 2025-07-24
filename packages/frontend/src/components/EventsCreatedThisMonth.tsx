import React, { useEffect, useState } from 'react';
import { getEventsCreatedThisMonth } from '../services/eventsService';
import { useTranslation } from 'react-i18next';
import { CursorArrowRaysIcon } from '@heroicons/react/24/outline';
import CardWrapper from './CardWrapper';

const EventsCreatedThisMonthAnalytics = () => {
  const [eventCount, setEventCount] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { t }: { t: (key: string) => string } = useTranslation();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getEventsCreatedThisMonth();
        setEventCount(response.eventsCreatedThisMonth);
      } catch (err: any) {
        console.error('Error fetching events:', err);
        setError(
          err.response?.data?.error || err.message || t('common.unexpectedError')
        );
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [t]);

  return (
    <CardWrapper
      title={t('AnalyticsCard.CreatedEvents.title') || 'אירועים שנוצרו'}
      icon={
        <CursorArrowRaysIcon
          className="text-green-600"
          style={{ width: '36px', height: '36px' }}
        />
      }
      value={
        loading ? (
          <span className="text-3xl font-bold text-gray-700">
            {t('common.loading')}...
          </span>
        ) : error ? (
          <span className="text-xl font-bold text-red-600">{error}</span>
        ) : (
          <span className="text-4xl font-bold text-gray-800">
            {eventCount ?? 0}
          </span>
        )
      }
      description={
        t('AnalyticsCard.CreatedEvents.description') || 'מספר האירועים שנוצרו החודש'
      }
    />
  );
};

export default EventsCreatedThisMonthAnalytics;
