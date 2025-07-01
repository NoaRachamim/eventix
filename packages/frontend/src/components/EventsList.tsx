import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import eventService from '../services/eventsService';
import { Event } from '@eventix/shared';
import EventCard from './EventCard';
<<<<<<< HEAD
import {apiService, CheckHealth} from '../services/apiServices';
=======
import apiService from '../services/apiServices';
import FormTailwind from './form'; // ייבוא רכיב הטופס
>>>>>>> e409fca9ed47553e692c4d810a88f6cd170457e8
import { useTranslation } from 'react-i18next';
import { FaUserCircle } from 'react-icons/fa';
import 'react-tooltip/dist/react-tooltip.css';
import Profile from '../components/Proffile';
import { Tooltip } from 'react-tooltip';
function EventsList() {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
const UserIcon = FaUserCircle as React.FC;
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [healthStatus, setHealthStatus] = useState<string>('checking...');
  const [Upcomingevents, setUpcomingEvents] = useState<Event[]>([]);
  const [PastEvents, setPastEvents] = useState<Event[]>([]);
  const [viewMode, setViewMode] = useState<'cards' | 'rows'>('cards');
<<<<<<< HEAD
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);

=======
>>>>>>> e409fca9ed47553e692c4d810a88f6cd170457e8
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false); // מצב המודל
  const [itemsPerPage, setItemsPerPage] = useState<number>(5); // ברירת מחדל 5
    const { t }: { t: (key: string) => string } = useTranslation();
  const navigate = useNavigate();
<<<<<<< HEAD
   const loadEvents = async (page: number = currentPage) => {
=======

  useEffect(() => {
    loadEvents();
    checkHealth();
  }, []);

  const loadEvents = async (page: number = currentPage) => {
>>>>>>> e409fca9ed47553e692c4d810a88f6cd170457e8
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
<<<<<<< HEAD
          // console.log("name:", element.title, "datetime:", element.datetime, "parsed:", new Date(element.datetime));
=======
>>>>>>> e409fca9ed47553e692c4d810a88f6cd170457e8
          if (new Date(element.datetime) > now) {
            upcoming.push(element);
          } else {
            past.push(element);
          }
        }
        setUpcomingEvents(upcoming);
        setPastEvents(past);
<<<<<<< HEAD
        console.log("upcoming events",Upcomingevents)
         console.log("past events",PastEvents)
      }
      else {
=======
      } else {
>>>>>>> e409fca9ed47553e692c4d810a88f6cd170457e8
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
      const health = await CheckHealth();
      setHealthStatus(health.success ? 'healthy' : 'unhealthy');
    } catch (err) {
      setHealthStatus('unhealthy');
    }
  };

  // בטעינה ראשונית
  useEffect(() => {
    loadEvents();
    checkHealth();
  }, []);

  // כל פעם שמשתנה itemsPerPage
  useEffect(() => {
    loadEvents(1); // חזרה לעמוד ראשון
  }, [itemsPerPage]);

  // const loadEvents = async (page: number = currentPage) => {
  // useEffect(() => {
  //   loadEvents();
  // }, []);

 


  const handleEventClick = (event: Event) => {
    navigate(`/event/${event.id}`);
  };

  const clearSelection = () => {
    setSelectedEvent(null);
  };

  return (
<<<<<<< HEAD
      <div>
    <header style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '8px 10px',
      backgroundColor: '#282c34',
      color: 'white'
    }}>
      <h2>{t('EventList.events')} ({events.length})</h2>
=======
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
>>>>>>> e409fca9ed47553e692c4d810a88f6cd170457e8

      <div style={{ fontSize: '14px', opacity: 0.8 }}>
        {t('EventList.backend status')}:
        <span style={{
          color: healthStatus === 'healthy' ? 'lightgreen' : 'salmon',
          fontWeight: 'bold',
          marginLeft: '6px'
        }}>
          {healthStatus}
        </span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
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
          {loading ? t('EventList.loading') + '...' : t('EventList.refresh')}
        </button>
<<<<<<< HEAD

        <button
          data-tooltip-id="profile-tooltip"
          data-tooltip-content="Go to Profile"
          onClick={() => setIsProfileOpen(true)}
=======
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
>>>>>>> e409fca9ed47553e692c4d810a88f6cd170457e8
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
            onClick={() => alert("כאן תוסיפי לוגיקה לפתיחת טופס הוספת אירוע")}
          >
            {t('EventList.add new event')}
          </button>
        </div>
{/*הצגת שורות וכרטיסים*/}
        <div style={{ marginBottom: '20px' }}>
          {/*הצגת  וכרטיסים*/}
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
            {t('EventList.card display')}
          </button>
{/*הצגת  שורות*/}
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
            {t('EventList.row display')}
          </button>
        </div>
<<<<<<< HEAD
=======
      ) : (
        <>
          {Upcomingevents.length > 0 ? (
            <div style={{ marginBottom: '40px' }}>
>>>>>>> e409fca9ed47553e692c4d810a88f6cd170457e8

        {/* אירועים עתידיים */}
        {Upcomingevents.length > 0 ? (
          <div style={{ marginBottom: '40px' }}>
            <h2 style={{ marginBottom: '16px' }}>{t('EventList.upcoming events')}...</h2>
            {viewMode === 'cards' ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
                {Upcomingevents.map((event) => (
                  <EventCard key={event.id} event={event} onClick={handleEventClick} />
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
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {Upcomingevents.map((event) => (
<<<<<<< HEAD
                    <tr key={event.id}>
                      <td style={{ padding: '10px', border: '1px solid #ddd' }}>{event.title}</td>
                      <td style={{ padding: '10px', border: '1px solid #ddd' }}>{new Date(event.datetime).toLocaleString()}</td>
                      <td style={{ padding: '10px', border: '1px solid #ddd' }}>{event.location}</td>
                      <td style={{ padding: '10px', border: '1px solid #ddd' }}>participant</td>
                      <td style={{ padding: '10px', border: '1px solid #ddd' }}>
=======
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
>>>>>>> e409fca9ed47553e692c4d810a88f6cd170457e8
                        <button
                          style={{
                            padding: '4px 8px',
                            backgroundColor: loading ? '#ccc' : '#28a745',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: loading ? 'not-allowed' : 'pointer'
                          }}
<<<<<<< HEAD
                          onClick={() => handleEventClick(event)}
                        >צפייה</button>
                      </td>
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
=======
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
>>>>>>> e409fca9ed47553e692c4d810a88f6cd170457e8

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

<<<<<<< HEAD

    
     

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

        {/* {loading ? (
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
        )} */}
      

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
        {/*כל מה שקשור לPaging*/}
=======
>>>>>>> e409fca9ed47553e692c4d810a88f6cd170457e8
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
      </main>
    </div>
  );
}

export default EventsList;
