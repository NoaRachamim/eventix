import { useEffect, useState } from 'react';
import { Card, CardContent, Typography, CircularProgress } from '@mui/material';
import { getRequest } from '../services/apiServices';
import CardWrapper from './CardWrapper';
import { UsersIcon } from 'lucide-react';

const TotalMonthlyVolunteers = () => {
    const [count, setCount] = useState<number | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    useEffect(() => {
        async function fetchData() {
            try {
                const result = await getRequest<{ count: number }>('/meal_train/with-volunteers');
                setCount(result.count);
            } catch (err) {
                console.error('', err);
                console.error('Error fetching volunteers', err);
                setError(err instanceof Error ? err.message : 'An error occurred while fetching volunteers');
                setCount(0);
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, []);

    return (
        <CardWrapper
            title='סה"כ מתנדבים החודש'
            icon={
                <UsersIcon
                    className="text-4xl text-green-600"
                    style={{ width: '50px', height: '50px' }}
                />
            }
            value={
                loading ? (
                    <span className="inline-block w-4 h-4 border-2 border-[#045937] border-t-transparent rounded-full animate-spin" />
                ) : error ? (
                    <span className="text-xl font-bold text-red-600">{error}</span>
                ) : (
                    <span className="text-4xl font-bold text-gray-800">
                        {count ?? 0}
                    </span>
                )
            }
            description='מספר המתנדבים שהתנדבו החודש'
        />
    );
};

export default TotalMonthlyVolunteers;
