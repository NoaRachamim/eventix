import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaChartBar } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
// import ShabbatStatisticsCard from './ShabbatStatistics';

const PlansIcon = FaChartBar as unknown as React.FC<React.SVGProps<SVGSVGElement>>;

interface EventsResponse {
    count: number;
}

const ShabbatSyncAnalytics = () => {
    const [eventCount, setEventCount] = useState<number | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const { t }: { t: (key: string) => string } = useTranslation();

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                const response = await axios.get<EventsResponse>('/api/statistics/plans-this-week', {
                    withCredentials: true,
                });
                setEventCount(response.data.count);
            } catch (err: any) {
                console.error('Error fetching plans:', err);
                setError(err.response?.data?.error || err.message || 'An unexpected error occurred.');
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, []);

    return (
        <div className="bg-gray-100 h-screen grid place-items-center">
            <div>
                <div className="flex justify-center mb-8">
                    {/* <ShabbatStatisticsCard /> */}
                </div>
                <div
                    className="
          bg-white
          border border-gray-200
          rounded-lg
          shadow-lg
          transition-transform duration-300 ease-in-out
          max-w-xs w-full
          hover:scale-105
        "
                >
                    <div className="bg-gray-50 border-b border-gray-200 rounded-t-lg p-4">
                        <h5 className="m-0 text-xl font-semibold text-gray-600">
                            {t('ShabbatSyncAnalytics.title')}
                        </h5>
                    </div>
                    <div className="p-6">
                        <div className="flex items-center">
                            <PlansIcon className="text-4xl text-green-600 mr-4" />
                            {loading ? (
                                <h4 className="m-0 text-3xl font-bold text-gray-700">
                                    {t('common.loading')}...
                                </h4>
                            ) : error ? (
                                <h4 className="m-0 text-xl font-bold text-red-600">
                                    {t('common.error')}: {error}
                                </h4>
                            ) : (
                                <h4 className="m-4 text-3xl font-bold text-gray-800">
                                    {eventCount !== null ? eventCount : t('common.noData')}
                                </h4>
                            )}
                        </div>
                        <p className="m-0 text-base text-gray-700 mt-0">
                            {t('ShabbatSyncAnalytics.description')}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ShabbatSyncAnalytics;
