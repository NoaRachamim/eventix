import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchEvents } from '../services/eventsService';
import { Event } from '@eventix/shared';
import EventCard from './EventCard';
import { FaUserCircle } from 'react-icons/fa';
import 'react-tooltip/dist/react-tooltip.css';
import Profile from '../components/Profile';
import { Tooltip } from 'react-tooltip';
import { apiService } from '../services/apiServices';

const UserIcon = FaUserCircle as React.FC;

function EventsList() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [healthStatus, setHealthStatus] = useState<string>('checking...');
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);

  const navigate = useNavigate();

  useEffect(() => {
    loadEvents();
  }, []);

    const loadEvents = async () => {
        try {
            setLoading(true);
            setError(null);
            const fetchedEvents = await apiService.getEvents();
            setEvents(fetchedEvents);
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

  return (
    <div>
      <header style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '8px 10px',
        backgroundColor: '#282c34',
        color: 'white'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <button
            data-tooltip-id="profile-tooltip"
            data-tooltip-content="Go to Profile"
            onClick={() => setIsProfileOpen(true)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: '1.8em',
              color: 'white',
              padding: 0
            }}
          >
            {profileImage ? (
              <img
                src={profileImage}
                alt="Profile"
                style={{
                  width: '42px',
                  height: '42px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '2px solid white'
                }}
              />
            ) : (
              <UserIcon />
            )}
          </button>
          <Tooltip id="profile-tooltip" place="bottom" />
        </div>
      </header>

      <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px'
        }}>
          <h2>Events ({events.length})</h2>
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

      {/* פרופיל צידי */}
      {isProfileOpen && (
        <div style={{
          position: 'fixed',
          top: 0,
          right: 0,
          width: '400px',
          height: '100%',
          backgroundColor: 'white',
          boxShadow: '-2px 0 5px rgba(0,0,0,0.3)',
          zIndex: 1000,
          overflowY: 'auto',
          transition: 'transform 0.3s ease-in-out'
        }}>
          <button
            onClick={() => setIsProfileOpen(false)}
            style={{
              position: 'absolute',
              top: 10,
              right: 10,
              fontSize: '1.5em',
              border: 'none',
              background: 'none',
              cursor: 'pointer'
            }}
          >
            ✕
          </button>
          <Profile embedded={true} onImageChange={setProfileImage} />
        </div>
      )}
    </div>
  );
};

export default EventsList;
