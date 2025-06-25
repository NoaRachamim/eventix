import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchEvents } from '../services/eventsService';
import { Event } from '@eventix/shared';
import EventCard from './EventCard';

function EventsList() {
    const [events, setEvents] = useState<Event[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [healthStatus, setHealthStatus] = useState<string>('checking...');

    const navigate = useNavigate();

    useEffect(() => {
        loadEvents();
    }, []);

  const loadEvents = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchEvents();
      setEvents(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'שגיאה בטעינת אירועים');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEvents();
    // checkHealth().then((res) => {
    //   setHealthStatus(res.success ? 'healthy' : 'unhealthy');
    // }).catch(() => {
    //   setHealthStatus('unhealthy');
    // });
  }, []);

    return (
        <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '20px'
            }}>
                <h2>Events ({events.length})</h2>
                <div style={{ fontSize: '14px', opacity: 0.8 }}>
                    Backend Status: <span style={{
                        color: healthStatus === 'healthy' ? 'lightgreen' : 'salmon',
                        fontWeight: 'bold'
                    }}>
                        {healthStatus}
                    </span>
                </div>
                <button
                    onClick={loadEvents}
                    disabled={loading}
                    style={{
                        padding: '8px 16px',
                        backgroundColor: loading ? '#ccc' : '#28a745',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: loading ? 'not-allowed' : 'pointer'
                    }}
                >
                    {loading ? 'Loading...' : 'Refresh'}
                </button>
            </div>

      {error && (
        <div style={{
          padding: '12px',
          backgroundColor: '#f8d7da',
          color: '#721c24',
          border: '1px solid #f5c6cb',
          borderRadius: '4px',
          marginBottom: '20px'
        }}>
          Error: {error}
        </div>
      )}

      {loading ? (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          Loading events...
        </div>
      ) : events.length > 0 ? (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '16px'
        }}>
          {events.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onClick={() => navigate(`/event/${event.id}`)}
            />
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
          No events found
        </div>
      )}
 
    </main>
  );
};

export default EventsList;