import { useEffect, useState } from 'react';
import { Card, CardContent, Typography, CircularProgress } from '@mui/material';
import { getRequest } from '../services/apiServices';

const TotalMonthlyVolunteers = () => {
    const [count, setCount] = useState<number | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchData() {
            try {
                console.log("----------------------------");
                const result = await getRequest<{ count: number }>('/meal_train/with-volunteers');
                console.log(':::::::::::::::::::!!!!!!!!!!!!!!!!!!!!!!:', result.count);
                setCount(result.count);
            } catch (err) {
                console.error('', err);
                console.error('Error fetching volunteers', err);
                setCount(0);
            } finally {
                setLoading(false);
            }
        }

        fetchData();
    }, []);

    return (
        <Card sx={{ mb: 4, p: 2, backgroundColor: '#e8f5e9' }}>
            <CardContent>
                <Typography variant="h6" fontWeight="bold" mb={1} textAlign="center">
                    סה"כ מתנדבים החודש
                </Typography>
                {loading ? (
                    <CircularProgress />
                ) : (
                    <Typography variant="h4" color="green" textAlign="center">
                        {count}
                    </Typography>
                )}
            </CardContent>
        </Card>
    );
};

export default TotalMonthlyVolunteers;
