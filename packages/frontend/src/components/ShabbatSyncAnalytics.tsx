import React, { useEffect, useState } from 'react';
import { apiService } from '../services/apiServices';
import { FaChartBar } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import CardWrapper from './CardWrapper';
import { useAuth } from '../context/AuthContext';

const PlansIcon = FaChartBar as unknown as React.FC<React.SVGProps<SVGSVGElement>>;

interface EventsResponse {
    count: number;
}

const ShabbatSyncAnalytics = () => {
    const [eventCount, setEventCount] = useState<number | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const { t }: { t: (key: string) => string } = useTranslation();
    const { isAuthenticated } = useAuth();

    useEffect(() => {
        const fetchData = async () => {
            if (!isAuthenticated) {
                setLoading(false);
                setError('User not authenticated');
                return;
            }

            setLoading(true);
            setError(null);
            try {
                const response = await apiService.get<EventsResponse>('statistics/plans-this-week');
                setEventCount(response.data.count);
            } catch (err: any) {
                console.error('Error fetching plans:', err);
                setError(err.response?.data?.error || err.message || 'An unexpected error occurred.');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [isAuthenticated]);

    return (
        <div className="grid place-items-center space-y-8">
            <CardWrapper
                title={t('ShabbatSyncAnalytics.title')}
                icon={<PlansIcon className="text-4xl text-green-600" />}
                value={
                    loading ? (
                        <span className="inline-block w-4 h-4 border-2 border-[#045937] 
                        border-t-transparent rounded-full animate-spin" />
                    ) : error ? (
                        <span className="text-xl font-bold text-red-600">
                            {t('common.error')}: {error}
                        </span>
                    ) : (
                        <span className="text-4xl font-bold text-gray-800">
                            {eventCount !== null ? eventCount : t('common.noData')}
                        </span>
                    )
                }
                description={t('ShabbatSyncAnalytics.description')}
            />
        </div>
    );
};

export default ShabbatSyncAnalytics;
