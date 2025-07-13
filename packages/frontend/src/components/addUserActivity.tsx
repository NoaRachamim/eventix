// React component
import { useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { fetchAuthenticatedUser } from '../services/usersService';

const AddUserActivity = () => {
    console.log("Component rendered");
    const [appName, setAppName] = useState('');
    const [userId, setUserId] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        setAppName("MealTrain")
        const fetchUser = async () => {
            try {
                const user = await fetchAuthenticatedUser();
                setUserId(user.id); // עדכון ה-userId
            } catch (err) {
                console.error("Error fetching user:", err);
                toast.error("Failed to fetch authenticated user.");
            }
        };

        fetchUser();
    }, []); // יירץ פעם אחת כשנכנסים לקומפוננטה


    const handleAddActivity = async () => {
        if (!userId) {
            toast.error("User is not authenticated");
            return;
        }
        setLoading(true);
        setError(null); // ננקה שגיאות קודם
        try {
            const response = await fetch('http://localhost:3001/api/user-activity/add', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ appName, userId }),
                credentials: 'include',
            });

            const data = await response.json();
            console.log('Activity added:', data);
            toast.success('Activity added:', data)
        }
        catch (error: any) {
            console.error(error);
            toast.error('Activity added failed: ' + (error.message || 'Unknown error'));
        }
        finally {
            setLoading(false);
        }
    };

    // אם יש טעינה
    if (loading) return <div>Loading...</div>;

    // אם יש שגיאה
    if (error) return <div>Error: {error}</div>;

    return (
        <div>
            <button onClick={handleAddActivity}>Add Activity</button>
        </div>
    );
};

export default AddUserActivity;
