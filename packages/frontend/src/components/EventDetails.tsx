import React, { useState, useEffect } from 'react';
import { Event } from '@eventix/shared';
import { apiService } from '../services/api';
import EventCard from './EventCard';
import { useParams, useNavigate } from 'react-router-dom';

function EventDetails() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();


    const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);


    useEffect(() => {
        if (id) {
            loadEventDetails(id);
        }
    }, [id]);

    const loadEventDetails = async (eventId: string) => {
        try {
            setLoading(true);
            setError(null);
            const fullEvent = await apiService.getEvent(eventId);
            setSelectedEvent(fullEvent);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load event details');
            console.error('Failed to fetch event details:', err);
        } finally {
            setLoading(false);
        }
    };

    const clearSelection = () => {
        navigate('/');
    };

    if (loading) {
        return <div style={{ textAlign: 'center', padding: '40px' }}>Loading event details...</div>;
    }

    if (error) {
        return (
            <div style={{
                padding: '12px',
                backgroundColor: '#f8d7da',
                color: '#721c24',
                border: '1px solid #f5c6cb',
                borderRadius: '4px',
                margin: '20px auto',
                maxWidth: '800px'
            }}>
                Error: {error}
                <button
                    onClick={() => navigate('/')}
                    style={{ marginLeft: '10px', padding: '5px 10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                    Back to Events
                </button>
            </div>
        );
    }

    if (!selectedEvent) {
        return (
            <div style={{ textAlign: 'center', padding: '40px' }}>
                Event not found.
                <button
                    onClick={() => navigate('/')}
                    style={{ marginLeft: '10px', padding: '5px 10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}
                >
                    Back to Events
                </button>
            </div>
        );
    }

    return (
        <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
            <div>
                <button
                    onClick={clearSelection}
                    style={{
                        marginBottom: '20px',
                        padding: '8px 16px',
                        backgroundColor: '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    ← Back to Events
                </button>
                <h2>Event Details</h2>
                <EventCard event={selectedEvent} />
            </div>
        </main>
    );
}

export default EventDetails;