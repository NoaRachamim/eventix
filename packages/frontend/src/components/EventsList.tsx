import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import eventService from '../services/eventsService';
import { Event } from '@eventix/shared';
import EventCard from './EventCard';
import apiService from '../services/apiServices';
import FormTailwind from './form'; // ייבוא רכיב הטופס
import { useTranslation } from 'react-i18next';

function EventsList() {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [healthStatus, setHealthStatus] = useState<string>('checking...');
  const [Upcomingevents, setUpcomingEvents] = useState<Event[]>([]);
  const [PastEvents, setPastEvents] = useState<Event[]>([]);
  const [viewMode, setViewMode] = useState<'cards' | 'rows'>('cards');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false); // מצב המודל
  const [itemsPerPage, setItemsPerPage] = useState<number>(5); // ברירת מחדל 5
    const { t }: { t: (key: string) => string } = useTranslation();
  const navigate = useNavigate();

  useEffect(() => {
    loadEvents();
    checkHealth();
  }, []);

  const loadEvents = async (page: number = currentPage) => {
    try {
      setLoading(true);
      setError(null);
      const response = await eventService.getEvents(page, itemsPerPage);
      if (response.success) {
        const fetchedEvents = response.data;
        setEvents(response.data);
        setTotalPages(response.totalPages || 1);
        setCurrentPage(page);
        const upcoming: Event[] = [];
        const past: Event[] = [];
        const now = new Date();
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
      } else {
        setError('Failed to fetch events');
      }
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
      <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
        <button
          style={{
            fontWeight: 'bold',
            margin: '20px',
            fontSize: '26px',
            padding: '8px 16px',
            backgroundColor: '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
          onClick={() => setIsModalOpen(true)} // פתח את המודל
        >
          {t('EventList.add new event')}
        </button>
      </div>

  {isModalOpen && (
  <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-70 z-50">
    <div className="bg-white p-2 rounded-lg shadow-lg w-80">
      <span className="absolute top-2 right-2 cursor-pointer" onClick={() => setIsModalOpen(false)}>&times;</span>
      <FormTailwind onClose={() => setIsModalOpen(false)} /> {/* העבר את פונקציית הסגירה */}
      
      {/* הוספת כפתור ליציאה */}
      <button
        onClick={() => setIsModalOpen(false)}
        style={{
          marginTop: '20px',
          padding: '8px 16px',
          backgroundColor: '#28a745',
          color: 'white',
          border: 'none',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        חזרה לרשימת אירועים
      </button>
    </div>
  </div>
)}

      {/* שאר הקוד שלך */}
      <div style={{ marginBottom: '20px' }}>
        <button
          onClick={() => setViewMode('cards')}
          style={{
            marginRight: '10px',
            backgroundColor: viewMode === 'cards' ? '#007bff' : '#ccc',
            color: 'white',
            padding: '6px 12px',
            borderRadius: '4px',
            border: 'none',
            cursor: 'pointer'
          }}
        >
{t('EventList.row display')}
        </button>
        <button
          onClick={() => setViewMode('rows')}
          style={{
            backgroundColor: viewMode === 'rows' ? '#007bff' : '#ccc',
            color: 'white',
            padding: '6px 12px',
            borderRadius: '4px',
            border: 'none',
            cursor: 'pointer'
          }}
        >
{t('EventList.card display')}
        </button>
      </div>
      <div style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '20px'
      }}>
        <h2>Events ({events.length})</h2>

        <h2> {t('EventList.events')} ({events.length})</h2>
        <div style={{ fontSize: '14px', opacity: 0.8 }}>
          {t('EventList.backend status')} : <span style={{
            color: healthStatus === 'healthy' ? 'lightgreen' : 'salmon',
            fontWeight: 'bold'
          }}>
            {healthStatus}
          </span>
        </div>

        <button
          onClick={() => loadEvents(currentPage)}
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
          {loading ? `${t('EventList.loading')}...`  : `${t('EventList.refresh')}...`}
        </button>
      </div>
      <div style={{ marginBottom: '20px', textAlign: 'left' }}>
        <label dir="rtl" htmlFor="perPageSelect" style={{ marginRight: '8px', fontWeight: 'bold', direction: 'rtl', textAlign: 'right' }}>
     {t('EventList.Number of events per page')} : 
        </label>
        <br></br>
        <select
          id="perPageSelect"
          value={itemsPerPage}
          onChange={(e) => {
            setItemsPerPage(Number(e.target.value));
          }}
          style={{
            padding: '6px 12px',
            borderRadius: '4px',
            border: '1px solid #ccc',
            fontSize: '14px'
          }}
        >
          {[5, 10, 20, 50].map((n) => (
            <option key={n} value={n}>{n}</option>
          ))}
        </select>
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
          {t('EventList.error')}: {error}
        </div>
      )}

      {loading ? (
        <div style={{ textAlign: 'center', padding: '40px' }}>
          {t('EventList.loading')}...
        </div>
      ) : (
        <>
          {Upcomingevents.length > 0 ? (
            <div style={{ marginBottom: '40px' }}>

              <h2 style={{ marginBottom: '16px' }}>`${t('EventList.upcoming events')}...`</h2>
              {viewMode === 'cards' ? (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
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
              ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
             
                  <thead>
                    <tr style={{ backgroundColor: '#f2f2f2' }}>
                      <th style={{ padding: '10px', border: '1px solid #ddd' }}>{t('EventList.title')}</th>
                      <th style={{ padding: '10px', border: '1px solid #ddd' }}>{t('EventList.datetime')}</th>
                      <th style={{ padding: '10px', border: '1px solid #ddd' }}>{t('EventList.location')}</th>
                      <th style={{ padding: '10px', border: '1px solid #ddd' }}>{t('EventList.role')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {Upcomingevents.map((event) => (
                      <tr key={event.id}>
                        <td style={{ padding: '10px', border: '1px solid #ddd' }}>{event.title}</td>
                        <td style={{ padding: '10px', border: '1px solid #ddd' }}>{new Date(event.datetime).toLocaleString()}</td>
                        <td style={{ padding: '10px', border: '1px solid #ddd' }}>{event.location}</td>
                        <td style={{ padding: '10px', border: '1px solid #ddd' }}>participant</td>
                        <button
                          style={{
                            padding: '4px 8px',
                            backgroundColor: loading ? '#ccc' : '#28a745',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: loading ? 'not-allowed' : 'pointer'
                          }}
                          onClick={() => handleEventClick(event)}>צפייה</button>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
             {t('EventList.there are no upcoming events')}
            </div>
          )}

          {PastEvents.length > 0 ? (
            <div>
              <h2 style={{ marginBottom: '16px' }}>{t('EventList.past events')}</h2>
              {viewMode === 'cards' ? (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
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
              ) : (
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <thead>
                    <tr style={{ backgroundColor: '#f2f2f2' }}>
                      <th style={{ padding: '10px', border: '1px solid #ddd' }}>{t('EventList.title')}</th>
                      <th style={{ padding: '10px', border: '1px solid #ddd' }}>{t('EventList.datetime')}</th>
                      <th style={{ padding: '10px', border: '1px solid #ddd' }}>{t('EventList.location')}</th>
                      <th style={{ padding: '10px', border: '1px solid #ddd' }}>{t('EventList.role')}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PastEvents.map((event) => (
                      <tr key={event.id}>
                        <td style={{ padding: '10px', border: '1px solid #ddd' }}>{event.title}</td>
                        <td style={{ padding: '10px', border: '1px solid #ddd' }}>{new Date(event.datetime).toLocaleString()}</td>
                        <td style={{ padding: '10px', border: '1px solid #ddd' }}>{event.location}</td>
                        <td style={{ padding: '10px', border: '1px solid #ddd' }}>participant</td>
                        <button
                          style={{
                            padding: '4px 8px',
                            backgroundColor: loading ? '#ccc' : '#28a745',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: loading ? 'not-allowed' : 'pointer'
                          }}
                          onClick={() => handleEventClick(event)}>צפייה</button>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '20px', color: '#666' }}>
             {t('EventList.there are no previous events')}
            </div>
          )}

          {totalPages > 1 && (
            <div style={{ textAlign: 'center', marginTop: '40px' }}>
              <button
                onClick={() => loadEvents(currentPage - 1)}
                disabled={currentPage === 1}
                style={{
                  marginRight: '10px',
                  padding: '6px 12px',
                  cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                }}
              >
                {t('EventList.previous')}
              </button>

              {[...Array(totalPages)].map((_, index) => {
                const pageNum = index + 1;
                return (
                  <button
                    key={pageNum}
                    onClick={() => loadEvents(pageNum)}
                    style={{
                      margin: '0 4px',
                      fontWeight: currentPage === pageNum ? 'bold' : 'normal',
                      textDecoration: currentPage === pageNum ? 'underline' : 'none',
                      padding: '6px 12px',
                    }}
                  >
                    {pageNum}
                  </button>
                );
              })}

              <button
                onClick={() => loadEvents(currentPage + 1)}
                disabled={currentPage === totalPages}
                style={{
                  marginLeft: '10px',
                  padding: '6px 12px',
                  cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                }}
              >
                {t('EventList.next')}
              </button>
            </div>
          )}
        </>
      )}

      {selectedEvent && (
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
            ← {t('EventList.back to events')}
          </button>

          <h2>{t('EventList.event details')}</h2>
          <EventCard event={selectedEvent} />
        </div>
      )}
    </main>
  );
}

export default EventsList;
