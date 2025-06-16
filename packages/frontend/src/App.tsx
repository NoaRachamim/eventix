import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import EventsList from './components/EventsList';
import EventDetails from './components/EventDetails';
import './App.css';
import { ok } from 'assert';

import StyledForm from './components/form';
import { Provider } from 'react-redux';
import { store } from './components/store';

function App() {
<<<<<<< HEAD
  const [events, setEvents] = useState<Event[]>([]);
  const [Upcomingevents, setUpcomingEvents] = useState<Event[]>([]);
  const [PastEvents, setPastEvents] = useState<Event[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [healthStatus, setHealthStatus] = useState<string>('checking...');

  useEffect(() => {
    loadEvents();
    checkHealth();
  }, []);

  const loadEvents = async () => {
    const now = new Date();

    try {
      setLoading(true);
      setError(null);
      const fetchedEvents = await apiService.getEvents();
      setEvents(fetchedEvents);

      const upcoming: Event[] = [];
      const past: Event[] = [];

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

  const handleEventClick = async (event: Event) => {
    try {
      const fullEvent = await apiService.getEvent(event.id);
      setSelectedEvent(fullEvent);
    } catch (err) {
      console.error('Failed to fetch event details:', err);
    }
  };

  const clearSelection = () => {
    setSelectedEvent(null);
  };
  

=======
>>>>>>> a99b125a5764a62e09079482069f0eb2e9a6a1a4
  return (
<<<<<<< HEAD
    // <div className="App">
    //   <header className="App-header">
    //     <h1>Eventix</h1>
    //     <div style={{ fontSize: '14px', opacity: 0.8 }}>
    //       Backend Status: <span style={{ 
    //         color: healthStatus === 'healthy' ? 'lightgreen' : 'salmon',
    //         fontWeight: 'bold'
    //       }}>{healthStatus}</span>
    //     </div>
    //   </header>

    //   <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
    //     {selectedEvent ? (
    //       <div>
    //         <button 
    //           onClick={clearSelection}
    //           style={{
    //             marginBottom: '20px',
    //             padding: '8px 16px',
    //             backgroundColor: '#007bff',
    //             color: 'white',
    //             border: 'none',
    //             borderRadius: '4px',
    //             cursor: 'pointer'
    //           }}
    //         >
    //           ← Back to Events
    //         </button>
             
    //         <h2>Event Details</h2>
    //         <EventCard event={selectedEvent} />
    //       </div>
    //     ) : (
    //       <div>
    //         <div style={{ 
    //           display: 'flex', 
    //           justifyContent: 'space-between', 
    //           alignItems: 'center',
    //           marginBottom: '20px'
    //         }}>
    //           <h2>Events ({events.length})</h2>
    //           <button 
    //             onClick={loadEvents}
    //             disabled={loading}
    //             style={{
    //               padding: '8px 16px',
    //               backgroundColor: loading ? '#ccc' : '#28a745',
    //               color: 'white',
    //               border: 'none',
    //               borderRadius: '4px',
    //               cursor: loading ? 'not-allowed' : 'pointer'
    //             }}
    //           >
    //             {loading ? 'Loading...' : 'Refresh'}
    //           </button>
    //         </div>

    //         {error && (
    //           <div style={{
    //             padding: '12px',
    //             backgroundColor: '#f8d7da',
    //             color: '#721c24',
    //             border: '1px solid #f5c6cb',
    //             borderRadius: '4px',
    //             marginBottom: '20px'
    //           }}>
    //             Error: {error}
    //           </div>
    //         )}

    //         {loading ? (
    //           <div style={{ textAlign: 'center', padding: '40px' }}>
    //             Loading events...
    //           </div>
    //         ) : events.length > 0 ? (
    //           <div style={{
    //             display: 'grid',
    //             gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    //             gap: '16px'
    //           }}>
    //             {events.map((event) => (
    //               <EventCard 
    //                 key={event.id} 
    //                 event={event} 
    //                 onClick={handleEventClick}
    //               />
    //             ))}
    //           </div>
    //         ) : (
    //           <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
    //             No events found
    //           </div>
    //         )}
    //       </div>
          
    //     )}
    //   </main>
    // </div>
    <Provider store={store}>
  <StyledForm />
</Provider>
=======
    <div className="App">
      <header className="App-header">
        <h1>Eventix</h1>
<<<<<<< HEAD
        <div style={{ fontSize: '14px', opacity: 0.8 }}>
          Backend Status:{' '}
          <span
            style={{
              color: healthStatus === 'healthy' ? 'lightgreen' : 'salmon',
              fontWeight: 'bold',
            }}
          >
            {healthStatus}
          </span>
        </div>
      </header>

      <button
        style={{
          float: 'left',
          fontWeight: 'bold',
          margin: '5px 20px 20px',
          fontSize: '26px',
          padding: '8px 16px',
          backgroundColor: '#28a745',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        הוספת אירוע
      </button>

      <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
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
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '20px',
              }}
            >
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
                  cursor: loading ? 'not-allowed' : 'pointer',
                }}
              >
                {loading ? 'Loading...' : 'Refresh'}
              </button>
            </div>

            {error && (
              <div
                style={{
                  padding: '12px',
                  backgroundColor: '#f8d7da',
                  color: '#721c24',
                  border: '1px solid #f5c6cb',
                  borderRadius: '4px',
                  marginBottom: '20px',
                }}
              >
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
          </div>
        )}
      </main>
=======
      </header>

      <Router>
        <Routes>
          <Route path="/" element={<EventsList />} />
          <Route path="/event/:id" element={<EventDetails />} />
          {/* הוספת שגיאה עבור ID שלא קיים */}
          <Route path="*" element={<div>404 Not Found</div>} />
        </Routes>
      </Router>
>>>>>>> a99b125a5764a62e09079482069f0eb2e9a6a1a4
    </div>
>>>>>>> origin/TsivyaCohen
  );
}

export default App;
