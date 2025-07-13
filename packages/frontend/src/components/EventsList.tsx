import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import eventService from '../services/eventsService';
import { Event } from '@eventix/shared';
import EventCard from './EventCard';
import {apiService, CheckHealth} from '../services/apiServices';
import { useTranslation } from 'react-i18next';
import { FaUserCircle } from 'react-icons/fa';
import 'react-tooltip/dist/react-tooltip.css';
import Profile from '../components/Proffile';
import { Tooltip } from 'react-tooltip';
import eventsService from '../services/eventsService';
import { fetchAuthenticatedUser } from '../services/usersService';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Swal from 'sweetalert2';
// import FormTailwind from './Form'; // ייבוא הטופס
import EventCreateModeDialog from './templatesDialog'; // ton dialog de choix
import { eventTemplates, EventTemplateType, EventTemplate } from './eventTemplates'; // adapte le chemin si besoin
import Form from './Form'; // <-- c'est ton vrai composant de formulaire
import styles from "../css/Login.module.css";
import FormTailwind from './Form'; // ייבוא הטופס
import TablePagination from '@mui/material/TablePagination';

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
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(5); // ברירת מחדל 5
  const [totalItem, setTotalItem] = useState<number>();

  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false); // מצב חדש לניהול פתיחת הטופס
  const [showCreateModeDialog, setShowCreateModeDialog] = useState(false);
  const [templateToUse, setTemplateToUse] = useState<Partial<EventTemplate> | null>(null);

  const { t }: { t: (key: string) => string } = useTranslation();
  const navigate = useNavigate();
<<<<<<< HEAD
   const loadEvents = async (page: number = currentPage) => {
=======
  const loadEvents = async (page: number = currentPage, perPage: number = itemsPerPage) => {
>>>>>>> main
    try {
      setLoading(true);
      setError(null);
      const response = await eventService.getEvents(page, perPage);
      if (response.success) {
        const fetchedEvents = response.data;
        setEvents(response.data);
        setTotalPages(response.totalPages || 1);
        setCurrentPage(page);
        setTotalItem(response.totalItems);
        console.log(" current page", page, "total pages", totalPages, "events", events)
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
        console.log("upcoming events",Upcomingevents)
         console.log("past events",PastEvents)
      }
      else {
        setError('Failed to fetch events');
      }
    }
    catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load events');
    } finally {
      setLoading(false);
    }
  };

  const checkHealth = async () => {
    try {
      const health = await CheckHealth();
      if (typeof health === 'object' && health !== null && 'success' in health) {
        setHealthStatus((health as { success: boolean }).success ? 'healthy' : 'unhealthy');
      } else {
        setHealthStatus('unhealthy');
      }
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
    loadEvents(1, itemsPerPage); // חזרה לעמוד ראשון
  }, [itemsPerPage]);

  const handleEventClick = (event: Event) => {
    navigate(`/event/${event.id}`);
  };

  const handleDelete = async (id: string) => {
    const result = await Swal.fire({
      title: t('EventList.confirm delete'),
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: t('EventList.delete'),
      cancelButtonText: t('EventList.cancel'),
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085d6',
    });
    if (!result.isConfirmed) return;
    try {
      await eventsService.delete(id);
      await loadEvents();
      toast.success(t('EventList.delete success'), { position: 'top-center', autoClose: 2500 });
    } catch (err) {
      toast.error(t('EventList.delete error'), { position: 'top-center', autoClose: 3000 });
    }
  };

  // פתיחת הטופס
  const openForm = () => {
    setIsFormOpen(true);
  };

  // סגירת הטופס
  const closeForm = () => {
    setIsFormOpen(false);
  };

  // טיפול בהצלחת יצירת אירוע
  const handleFormSuccess = () => {
    loadEvents(); // טעינה מחדש של האירועים
  };

  //כדי לדעת מי מחובר... דרך ה API
  useEffect(() => {
    const loadUser = async () => {
      try {
        const user = await fetchAuthenticatedUser();
        setCurrentUserId(user?.id);
      } catch (err) {
        console.error('Failed to fetch current user', err);
      }
    };
    loadUser();
  }, []);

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
    <div>
      <header style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '8px 10px',
        backgroundColor: '#282c34',
        color: 'white'
      }}>
        <h2>{t('EventList.events')} ({totalItem})</h2>
>>>>>>> main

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

        {/*מציג את תיבה+ מספר אירועים לעמוד*/}
        {/* <div style={{ marginBottom: '20px', textAlign: 'left' }}>
          <label htmlFor="perPageSelect" style={{ marginRight: '8px', fontWeight: 'bold', direction: 'rtl' }}>
            {t('EventList.Number of events per page')}:
          </label>
          <select
            id="perPageSelect"
            value={itemsPerPage}
            onChange={(e) => {
              setItemsPerPage(Number(e.target.value));
            }}
            style={{
              direction: 'ltr',
              padding: '6px 12px',
              borderRadius: '4px',
              border: '1px solid #ccc',
            }}
          >
            {[5, 10, 20, 50].map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>
        </div>

        {/* כפתור הוספת אירוע */}

        <TablePagination
          component="div"
          count={totalItem ?? 0}
          page={currentPage - 1}
          onPageChange={(event, newPage) => {
            setCurrentPage(newPage + 1);
            loadEvents(newPage + 1, itemsPerPage);
          }}
          rowsPerPage={itemsPerPage}
          onRowsPerPageChange={(event) => {
            const newSize = parseInt(event.target.value, 10);
            setItemsPerPage(newSize);
            setCurrentPage(1); // חזרה לעמוד ראשון
            loadEvents(1, newSize);
          }}
           rowsPerPageOptions={[5, 10, 20, 50]}
        />
        {/*כפתור להוספת אירוע*/}

        <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
          <button
            style={{
              marginRight: '10px',
              backgroundColor: '#28a745',
              color: 'white',
              padding: '6px 12px',
              borderRadius: '4px',
              border: 'none',
              cursor: 'pointer',
              transition: 'background-color 0.3s, transform 0.2s',
            }}
            onClick={() => setShowCreateModeDialog(true)} // <-- Ouvre le dialog de choix au lieu du formulaire direct
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#218838'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#28a745'}
            onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.98)'}
            onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            {t('EventList.add new event')}
          </button>
          <EventCreateModeDialog
            open={showCreateModeDialog}
            onClose={() => setShowCreateModeDialog(false)}
            onSelectClassic={() => {
              setShowCreateModeDialog(false); // ferme le dialog
              setTemplateToUse(null);         // pas de template
              setIsFormOpen(true);            // ouvre le formulaire classique
            }}
            onSelectTemplate={(template) => {
              setShowCreateModeDialog(false); // ferme le dialog
              setTemplateToUse(template);     // stocke le template choisi
              setIsFormOpen(true);            // ouvre le formulaire pré-rempli
            }}
          />



        </div>
        {isFormOpen && (
          <Form
            onClose={() => {
              setIsFormOpen(false);
              setTemplateToUse(null); // <-- reset le template après fermeture
            }}
            onSuccess={handleFormSuccess}
            templateData={templateToUse || undefined} // <-- passe le template au formulaire
          />
        )}
        {/* טופס יצירת אירוע
        {isFormOpen && (
          <FormTailwind
            onClose={closeForm}
            onSuccess={handleFormSuccess}
          /> */}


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

        {/* אירועים עתידיים */}
        {Upcomingevents.length > 0 ? (
          <div style={{ marginBottom: '40px' }}>
            <h2 style={{ marginBottom: '16px' }}>{t('EventList.upcoming events')}...</h2>
            {viewMode === 'cards' ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '16px' }}>
                {Upcomingevents.map((event) => (
                  <EventCard
                    key={event.id}
                    event={event}
                    onClick={handleEventClick}
                    onDelete={handleDelete}
                    isOrganizer={currentUserId === event.createdBy}
<<<<<<< HEAD
=======

>>>>>>> main
                  />
                ))}
              </div>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
<<<<<<< HEAD
                  <tr style={{ backgroundColor: '#f2f2f2' }}>
=======
                  ל‚’<tr style={{ backgroundColor: '#f2f2f2' }}>
                    <th></th> {/* עמודה למחיקה */}
>>>>>>> main
                    <th style={{ padding: '10px', border: '1px solid #ddd' }}>{t('EventList.title')}</th>
                    <th style={{ padding: '10px', border: '1px solid #ddd' }}>{t('EventList.date')}</th>
                    <th style={{ padding: '10px', border: '1px solid #ddd' }}>{t('EventList.location')}</th>
                    <th style={{ padding: '10px', border: '1px solid #ddd' }}>{t('EventList.role')}</th>
                    <th></th>
                  </tr>
                </thead>
                <tbody>
                  {Upcomingevents.map((event) => (
                    <tr key={event.id}>
<<<<<<< HEAD
=======
                      <td style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'center' }}>
                        {event.createdBy === currentUserId && (
                          <button
                            style={{
                              padding: '4px 8px',
                              backgroundColor: loading ? '#ccc' : 'red',
                              color: 'white',
                              border: 'none',
                              borderRadius: '4px',
                              cursor: loading ? 'not-allowed' : 'pointer'
                            }}
                            onClick={() => handleDelete(event.id)}
                          >{t('EventList.delete')}</button>
                        )}
                      </td>
>>>>>>> main
                      <td style={{ padding: '10px', border: '1px solid #ddd' }}>{event.title}</td>
                      <td style={{ padding: '10px', border: '1px solid #ddd' }}>{new Date(event.datetime).toLocaleString()}</td>
                      <td style={{ padding: '10px', border: '1px solid #ddd' }}>{event.location}</td>
                      <td style={{ padding: '10px', border: '1px solid #ddd' }}>participant</td>
                      <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                        <button
                          style={{
                            padding: '4px 8px',
                            backgroundColor: loading ? '#ccc' : '#28a745',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: loading ? 'not-allowed' : 'pointer'
                          }}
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
        {/* אירועים קודמים */}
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
                    onDelete={handleDelete}
                    isOrganizer={currentUserId === event.createdBy}
                  // isOrganizer={true}
                  />
                ))}
              </div>
            ) : (
<<<<<<< HEAD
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
=======
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ backgroundColor: '#f2f2f2' }}>
                    <th></th> {/* עמודה למחיקה */}
                    <th style={{ padding: '10px', border: '1px solid #ddd' }}>{t('EventList.title')}</th>
                    <th style={{ padding: '10px', border: '1px solid #ddd' }}>{t('EventList.datetime')}</th>
                    <th style={{ padding: '10px', border: '1px solid #ddd' }}>{t('EventList.location')}</th>
                    <th style={{ padding: '10px', border: '1px solid #ddd' }}>{t('EventList.role')}</th>
                    <th></th> {/* עמודה לצפייה */}
                  </tr>
                </thead>
                <tbody>
                  {PastEvents.map((event) => (
                    <tr key={event.id}>
                      <td style={{ padding: '10px', border: '1px solid #ddd', textAlign: 'center' }}>

                        {event.createdBy === currentUserId && (
                          <button
                            style={{
                              padding: '4px 8px',
                              backgroundColor: loading ? '#ccc' : 'red',
                              color: 'white',
                              border: 'none',
                              borderRadius: '4px',
                              cursor: loading ? 'not-allowed' : 'pointer'
                            }}
                            onClick={() => handleDelete(event.id)}
                          >{t('EventList.delete')}</button>
                        )}
                      </td>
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
                      <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                        <button
>>>>>>> main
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
    
     
=======
>>>>>>> main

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
<<<<<<< HEAD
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
        
=======
        )}

>>>>>>> main
        {/*כל מה שקשור לPaging*/}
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

<<<<<<< HEAD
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
=======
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

        {/*במקרה שלוחצים על אירוע*/}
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
>>>>>>> main
      </main>
    </div>
  );
}

export default EventsList;