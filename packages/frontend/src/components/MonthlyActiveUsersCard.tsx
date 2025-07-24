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
