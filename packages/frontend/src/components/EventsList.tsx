import { Event } from '@eventix/shared';
import TablePagination from '@mui/material/TablePagination';
import { useCallback, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import eventService from '../services/eventsService';
import EventCard from './EventCard';
import 'react-tooltip/dist/react-tooltip.css';
import eventsService from '../services/eventsService';
import { fetchAuthenticatedUser } from '../services/usersService';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Swal from 'sweetalert2';
import EventCreateModeDialog from './templatesDialog'; // ton dialog de choix
import { EventTemplate } from './eventTemplates'; // adapte le chemin si besoin
import Form from './Form'; // <-- c'est ton vrai composant de formulaire
// import styles from "../css/Login.module.css";
import FormTailwind from './Form'; // ייבוא הטופס

import { FaUserCircle } from 'react-icons/fa';
import DietaryRestrictionsManager from './DietaryRestrictionsManager';
function EventsList() {
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const UserIcon = FaUserCircle as React.FC;

  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [Upcomingevents, setUpcomingEvents] = useState<Event[]>([]);
  const [PastEvents, setPastEvents] = useState<Event[]>([]);
  const [viewMode, setViewMode] = useState<'cards' | 'rows'>('cards');
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState<number>(5); // ברירת מחדל 5
  const [totalItem, setTotalItem] = useState<number>();
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false); // מצב חדש לניהול פתיחת הטופס
  const [showCreateModeDialog, setShowCreateModeDialog] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [templateToUse, setTemplateToUse] = useState<Partial<EventTemplate> | null>(null);
  const { t }: { t: (key: string) => string } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const pageFromUrl = parseInt(queryParams.get('page') || '1', 10);
  const loadEvents = useCallback(async (page: number = currentPage, perPage: number = itemsPerPage) => {
    try {
      console.log("!!!!!!!!!!!!!!!!!!1")
      setLoading(true);
      setError(null);
      const response = await eventService.getEvents(page, perPage);
      if (response.success) {
        const fetchedEvents = response.data;
        setEvents(fetchedEvents);
        setTotalPages(response.totalPages || 1);
        setCurrentPage(page);
        setTotalItem(response.totalItems);

        const upcoming: Event[] = [];
        const past: Event[] = [];
        const now = new Date();
        for (const event of fetchedEvents) {
          if (new Date(event.datetime) > now) {
            upcoming.push(event);
          } else {
            past.push(event);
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
  }, [itemsPerPage]); // שימי לב לתלויות

  // בתוך הקומפוננטה שלך
  const getPaginationBtnClass = () => {
    if (itemsPerPage <= 5) return 'px-2 py-0.5 text-xs';       // קטן מאוד
    if (itemsPerPage <= 10) return 'px-3 py-1 text-sm';       // קטן-בינוני
    if (itemsPerPage <= 20) return 'px-4 py-1.5 text-base';   // בינוני-גדול
    return 'px-5 py-2 text-lg';                               // גדול מאוד
  };
  // בטעינה ראשונית
  useEffect(() => {
    loadEvents(pageFromUrl, itemsPerPage); // טעינה לפי הפרמטר מה-URL
    // checkHealth();  
  }, [loadEvents, pageFromUrl, itemsPerPage]);
  // כל פעם שמשתנה itemsPerPage
  useEffect(() => {
    loadEvents(1, itemsPerPage); // חזרה לעמוד ראשון
  }, [loadEvents, itemsPerPage]);
  const handleEventClick = (event: Event) => {
    navigate(`/event/${event.id}?page=${currentPage}`);
  };

  const handleDelete = async (id: string) => {
    const result = await Swal.fire({
      title: t('EventList.confirm delete'),
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: t('EventList.delete'),
      cancelButtonText: t('EventList.cancel'),
      confirmButtonColor: '#d33',
      cancelButtonColor: '#3085D6',
    });
    if (!result.isConfirmed) return;
    try {
      await eventService.delete(id);
      await loadEvents();
      toast.success(t('EventList.delete success'), { position: 'top-center', autoClose: 2500 });
    } catch (err) {
      toast.error(t('EventList.delete error'), { position: 'top-center', autoClose: 3000 });
    }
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
        setIsAdmin((user as any)?.isAdmin); // ודאי שהשרת מחזיר isAdmin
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
    <div>
      <header style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '8px 10px',
        backgroundColor: '#282C34',
        color: 'white'
      }}>
        <h2>{t('EventList.events')} ({totalItem})</h2>
      </header>
      <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>





        {/*כפתור להוספת אירוע*/}
        <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
          <button
            style={{
              marginRight: '10px',
              backgroundColor: '#28A745',
              color: 'white',
              padding: '6px 12px',
              borderRadius: '4px',
              border: 'none',
              cursor: 'pointer',
              transition: 'background-color 0.3s, transform 0.2s',
            }}
            onClick={() => setShowCreateModeDialog(true)} // <-- Ouvre le dialog de choix au lieu du formulaire direct
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#218838'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#28A745'}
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
        
        {/*  ניהול מגבלות תזונה */}
        {isAdmin && (
          <div className="my-8">
            <DietaryRestrictionsManager isAdmin={true} />
          </div>
        )}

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
              backgroundColor: viewMode === 'cards' ? '#007BFF' : '#ccc',
              color: 'white',
              padding: '6px 12px',
              borderRadius: '4px',
              border: 'none',
              cursor: 'pointer',
              margin: '7px'
            }}
          >
            {t('EventList.card display')}
          </button>
          {/*הצגת  שורות*/}

          <button
            onClick={() => setViewMode('rows')}
            style={{
              backgroundColor: viewMode === 'rows' ? '#007BFF' : '#ccc',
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
                  />
                ))}
              </div>
            ) : (
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ backgroundColor: '#F2F2F2' }}>
                    <th></th> {/* עמודה למחיקה */}
                    <th style={{ padding: '10px', border: '1px solid #ddd' }}>{t('EventList.title')}</th>
                    <th style={{ padding: '10px', border: '1px solid #ddd' }}>{t('EventList.date')}</th>
                    <th style={{ padding: '10px', border: '1px solid #ddd' }}>{t('EventList.location')}</th>
                    <th style={{ padding: '10px', border: '1px solid #ddd' }}>{t('EventList.role')}</th>
                    <th></th> {/* עמודה לצפייה */}
                  </tr>
                </thead>
                <tbody>
                  {Upcomingevents.map((event) => (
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
                      <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                        <button
                          style={{
                            padding: '4px 8px',
                            backgroundColor: loading ? '#ccc' : '#28A745',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: loading ? 'not-allowed' : 'pointer'
                          }}
                          onClick={() => handleEventClick(event)}
                        >{t('EventList.show')}</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        ) : null}
        {/* אירועים קודמים */}
        {PastEvents.length > 0 ? (
          <div>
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
              <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ backgroundColor: '#F2F2F2' }}>
                    <th></th> {/* עמודה למחיקה */}
                    <th style={{ padding: '10px', border: '1px solid #ddd' }}>{t('EventList.title')}</th>
                    <th style={{ padding: '10px', border: '1px solid #ddd' }}>{t('EventList.date')}</th>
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

                      <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                        <button
                          style={{
                            padding: '4px 8px',
                            backgroundColor: loading ? '#ccc' : '#28A745',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: loading ? 'not-allowed' : 'pointer'
                          }}
                          onClick={() => handleEventClick(event)}
                        >{t('EventList.show')}</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        ) : null}
        {error && (
          <div style={{
            padding: '12px',
            backgroundColor: '#F8D7DA',
            color: '#721C24',
            border: '1px solid #F5C6CB',
            borderRadius: '4px',
            marginBottom: '20px'
          }}>
            Error: {error}
          </div>
        )}
        {/*כל מה שקשור לPaging*/}

        {/* Pagination - now part of normal document flow */}
        <div className="w-full bg-transparent px-4 py-4 border-t border-gray-200 rtl:text-right mt-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-0">


            {/* TablePagination */}
            <div className="overflow-x-auto">
              <TablePagination
                component="div"
                count={totalItem ?? 0}
                page={currentPage - 1}
                onPageChange={(event, newPage) => {
                  setCurrentPage(newPage + 1);
                  loadEvents(newPage + 1, itemsPerPage);
                }}
                rowsPerPage={itemsPerPage}
                onRowsPerPageChange={(event: any) => {
                  const newSize = parseInt(event.target.value, 10);
                  setItemsPerPage(newSize);
                  setCurrentPage(1);
                  loadEvents(1, newSize);
                }}
                rowsPerPageOptions={[5, 10, 20, 50]}
                labelRowsPerPage={t('EventList.Number of events per page')}
              />
            </div>

            {/* כפתורי עמודים */}
            {totalPages > 1 && (
              <div className="flex flex-wrap justify-center items-center gap-2">
                <button
                  onClick={() => loadEvents(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`px-4 py-1 rounded ${currentPage === 1
                    ? 'text-gray-400 cursor-not-allowed'
                    : 'hover:bg-gray-100'
                    }`}
                >
                  {t('EventList.previous')}
                </button>

                {(() => {
                  const pages: number[] = [];
                  const maxVisiblePages = 5;

                  // תמיד להציג את העמוד הראשון
                  pages.push(1);

                  // אם יש יותר מ-5 עמודים, נציג רק 5 ראשונים + העמוד הנוכחי + העמוד האחרון
                  if (totalPages <= maxVisiblePages) {
                    // אם יש 5 עמודים או פחות, נציג את כולם
                    for (let i = 2; i <= totalPages; i++) {
                      pages.push(i);
                    }
                  } else {
                    // אם יש יותר מ-5 עמודים
                    let startPage = Math.max(2, currentPage - 2);
                    let endPage = Math.min(totalPages - 1, currentPage + 2);

                    // וודא שאנחנו מציגים לפחות 5 עמודים ראשונים
                    if (currentPage <= 3) {
                      endPage = Math.min(totalPages - 1, maxVisiblePages);
                    }

                    // וודא שאנחנו מציגים לפחות 5 עמודים אחרונים
                    if (currentPage >= totalPages - 2) {
                      startPage = Math.max(2, totalPages - maxVisiblePages + 1);
                    }

                    // הוסף עמודים בין הראשונים לאחרונים
                    for (let i = startPage; i <= endPage; i++) {
                      if (!pages.includes(i)) {
                        pages.push(i);
                      }
                    }

                    // הוסף את העמוד האחרון אם הוא לא כבר ברשימה
                    if (!pages.includes(totalPages)) {
                      pages.push(totalPages);
                    }
                  }

                  // הוסף "..." אם יש פערים
                  const finalPages: JSX.Element[] = [];
                  for (let i = 0; i < pages.length; i++) {
                    if (i > 0 && pages[i] - pages[i - 1] > 1) {
                      finalPages.push(
                        <span key={`ellipsis-${i}`} className="px-2 text-gray-500">
                          ...
                        </span>
                      );
                    }
                    finalPages.push(
                      <button
                        key={pages[i]}
                        onClick={() => loadEvents(pages[i])}
                        className={`${getPaginationBtnClass()} rounded ${currentPage === pages[i]
                          ? 'font-bold underline text-blue-600'
                          : 'text-gray-700 hover:bg-gray-100'
                          }`}
                      >
                        {pages[i]}
                      </button>
                    );
                  }

                  return finalPages;
                })()}

                <button
                  onClick={() => loadEvents(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`px-4 py-1 rounded ${currentPage === totalPages
                    ? 'text-gray-400 cursor-not-allowed'
                    : 'hover:bg-gray-100'
                    }`}
                >
                  {t('EventList.next')}
                </button>
              </div>
            )}

          </div>
        </div>







        {/*במקרה שלוחצים על אירוע*/}
        {selectedEvent && (
          <div>
            <button
              onClick={clearSelection}
              style={{
                marginBottom: '20px',
                padding: '8px 16px',
                backgroundColor: '#007BFF',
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
    </div>
  );
}
export default EventsList;