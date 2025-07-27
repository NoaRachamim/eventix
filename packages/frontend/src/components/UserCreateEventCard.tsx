import React, { useEffect, useState } from 'react';
import { FaUser } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import eventService from '../services/eventsService';
import CardWrapper from './CardWrapper';
const PrimaryUserIcon = FaUser as unknown as React.FC<React.SVGProps<SVGSVGElement>>;
const UserCreateEventCard: React.FC = () => {
  const [usersCount, setUsersCount] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const { t }: { t: (key: string) => string } = useTranslation();
  useEffect(() => {
    async function fetchUsersCreateEvents() {
      try {
        const usersWithManyEventsCount = await eventService.getUsersWithManyEvents();
        setUsersCount(usersWithManyEventsCount);
      } catch (err: any) {
        setError(err.message || t('common.unexpectedError'));
      } finally {
        setLoading(false);
      }
    }
    fetchUsersCreateEvents();
  }, [t]);
  return (
    <CardWrapper
      title={t('AnalyticsCard.CreatedManyEventsCard.title')}
      icon={<PrimaryUserIcon className="text-4xl text-purple-600 mr-4" />
      }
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
            {usersCount ?? 0}
          </span>
        )
      }
      description={t('AnalyticsCard.CreatedManyEventsCard.description')}
    />
  );
};
export default UserCreateEventCard;









