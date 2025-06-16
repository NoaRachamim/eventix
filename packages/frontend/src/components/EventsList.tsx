import React, { useState, useEffect } from 'react';
import { Event } from '@eventix/shared';
import { apiService } from '../services/api';
import EventCard from './EventCard';
import { useNavigate } from 'react-router-dom';
import { FaUserCircle } from 'react-icons/fa';
import { Tooltip } from 'react-tooltip';
import 'react-tooltip/dist/react-tooltip.css';
import Profile from '../components/Proffile';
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
        checkHealth();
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
                            onClick={handleEventClick}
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
}

export default EventsList;