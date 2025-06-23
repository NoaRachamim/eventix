import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import eventService from '../services/eventsService';
import { Event } from '@eventix/shared';
import EventCard from './EventCard';
import apiService from '../services/apiServices';

function EventsList() {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [healthStatus, setHealthStatus] = useState<string>('checking...');
  const [Upcomingevents, setUpcomingEvents] = useState<Event[]>([]);
  const [PastEvents, setPastEvents] = useState<Event[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    loadEvents();
    checkHealth();
  }, []);

  const loadEvents = async () => {
    try {
      setLoading(true);
      setError(null);
      const fetchedEvents = await eventService.getEvents();
      setEvents(fetchedEvents);
      const upcoming: Event[] = [];
      const past: Event[] = [];
      const now = new Date()
      for (let i = 0; i < fetchedEvents.length; i++) {
        const element = fetchedEvents[i];
        if (new Date(element.datetime) > now) {
          upcoming.push(element);
        } else {
          past.push(element);
        }
      }

      setUpcomingEvents(upcoming);
      setPastEvents(past);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load events');
    } finally {
      setLoading(false);
    }
  };

  const checkHealth = async () => {
    try {
      const health = await apiService.checkHealth();
      setHealthStatus(health.success ? 'healthy' : 'unhealthy');
    } catch (err) {
      setHealthStatus('unhealthy');
    }
  };

  const handleEventClick = (event: Event) => {
    navigate(`/event/${event.id}`);
  };
  const clearSelection = () => {
    setSelectedEvent(null);
  };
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
          loading ....
        </div>
      ) : (
        <>
          {/* אירועים עתידיים */}
          {Upcomingevents.length > 0 ? (
            <div style={{ marginBottom: '40px' }}>
              <h2 style={{ marginBottom: '16px' }}>אירועים קרובים</h2>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns:
                    'repeat(auto-fill, minmax(300px, 1fr))',
                  gap: '16px',
                }}
              >
                {Upcomingevents.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    onClick={handleEventClick}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div
              style={{
                textAlign: 'center',
                padding: '20px',
                color: '#666',
              }}
            >
              אין אירועים קרובים
            </div>
          )}

          {/* אירועים קודמים */}
          {PastEvents.length > 0 ? (
            <div>
              <h2 style={{ marginBottom: '16px' }}>אירועים שעברו</h2>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns:
                    'repeat(auto-fill, minmax(300px, 1fr))',
                  gap: '16px',
                }}
              >
                {PastEvents.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    onClick={handleEventClick}
                  />
                ))}
              </div>
            </div>
          ) : (
            <div
              style={{
                textAlign: 'center',
                padding: '20px',
                color: '#666',
              }}
            >
              אין אירועים קודמים
            </div>
          )}
        </>
      )}
      {selectedEvent ? (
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
              cursor: 'pointer',
            }}
          >
            ← Back to Events
          </button>

          <h2>Event Details</h2>
          <EventCard event={selectedEvent} />
        </div>
      ) : (
        <div>
        </div>
      )}
    </main>
  );
}

export default EventsList;