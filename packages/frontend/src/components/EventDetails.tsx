import { FC, useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { Event } from '@eventix/shared/src';
import EventCard from './EventCard';
import EditEvent from './EditEvent';
import { fetchAuthenticatedUser } from '../services/usersService';
import ShowMenu from './ShowMenu';
// import 'react-toastify/dist/ReactToastify.css';
import { Square2StackIcon } from '@heroicons/react/24/outline';
import { useTranslation } from 'react-i18next';

import { toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
import eventsService from '../services/eventsService';
import { FaWhatsapp } from "react-icons/fa";
import { getTokenForEvent } from '../services/shareLinkService';


const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t }: { t: (key: string) => string } = useTranslation();
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isEditDialogOpen, setEditDialogOpen] = useState(false);
  const [editedEvent, setEditedEvent] = useState<Partial<Event>>({});
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);
  const [isDuplicateMode, setIsDuplicateMode] = useState(false); // מצב שכפו
  const [userRole, setUserRole] = useState<string | null>(null);
  const [thumbnailFile, setThumbnailFile] = useState<File | null>(null);



  const [token, setToken] = useState<string | null>(null);
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const page = queryParams.get('page') || '1';
  const FaWhatsappIcon = FaWhatsapp as unknown as FC<{ className?: string }>;
  const frontendUrl = process.env.REACT_APP_FRONTEND_URL;

  // Fetch the current user ID to check if the user is the organizer of the event
  useEffect(() => {
    const loadUser = async () => {
      try {
        const user = await fetchAuthenticatedUser();
        setCurrentUserId(user?.id);
        setUserRole(user?.role);
      } catch (err) {
        console.error('Failed to fetch current user', err);
      }
    };
    loadUser();
  }, []);
  useEffect(() => {
    if (!id) return;
    const loadEventDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await eventsService.getEventById(id, false);
        setSelectedEvent(data);
        // const tokenFromServer = await getTokenForEvent(id);
        // console.log("Fetched token:", tokenFromServer);
        // setToken(tokenFromServer);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error loading event data');
      } finally {
        setLoading(false);
      }
    };
    loadEventDetails();
  }, [id]);
  const SUPABASE_URL = 'https://tvqfvpqfdjqreivzhmcm.supabase.co';
  const BUCKET_NAME = 'event-thumbnails';
  const getImageUrl = (path: string) => {
    return `${SUPABASE_URL}/storage/v1/object/public/${BUCKET_NAME}/${path}`;
  };
  // שכפול אירוע
  const handleDuplicateEvent = () => {
    if (selectedEvent) {
      const duplicateEvent = {
        ...selectedEvent,
        id: undefined, // לא לכלול את ה-ID
        // date: '', // תאריך ברירת מחדל
        // assignments: [], // לא לכלול את ההקצאות
      };
      setEditedEvent(duplicateEvent);
      setIsDuplicateMode(true); // מצב שכפול
      setEditDialogOpen(true);
    } else {
      toast.error(t('EventDetails.duplicate error'), { position: 'top-center', autoClose: 2500 });
    }
  };
  const handleThumbnailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setThumbnailFile(e.target.files[0]);
    }
  };

const handleRemoveThumbnail = async () => {
  if (!id) return;

  try {
    const updatedEvent = { ...editedEvent, thumbnail: null }; // הסרת התמונה
    await eventsService.updateEvent(id, updatedEvent); // שליחה לעדכון הנתונים
    setEditedEvent(updatedEvent); // עדכון הקומפוננטה עם התמונה החדשה (ללא תמונה)
    toast.success(t('EventDetails.thumbnail removed'), { position: 'top-center', autoClose: 2500 });
  } catch (error) {
    console.error(error);
    toast.error(t('EventDetails.update error'), { position: 'top-center', autoClose: 2500 });
  }
  window.location.reload();
};


  // עריכה רגילה
  const handleEditEvent = () => {
    if (selectedEvent) {
      setEditedEvent(selectedEvent);
      setIsDuplicateMode(false); // עריכה רגילה
      setEditDialogOpen(true);
    }
  };

  const isOrganizer = selectedEvent?.createdBy === currentUserId || userRole === 'administrator';
  const canDuplicateEvent = true; // אפשר לכולם לשכפל

  console.log('createdBy:', selectedEvent?.createdBy, 'currentUserId:', currentUserId);
  // Handle input changes in the edit dialog
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const parsedValue =
      type === 'number'
        ? Number(value)
        : name === 'isLimited'
          ? (e.target as HTMLInputElement).checked
          : value;
    setEditedEvent((prev) => ({
      ...prev,
      [name]: parsedValue,
    }));
  };
  // Handle saving changes in the edit dialog
  const handleSaveChanges = async () => {
    if (!id) return;
    if (Object.keys(editedEvent).length === 0 && !thumbnailFile) {
      toast.warn(t('EventDetails.no changes made'), { position: 'top-center', autoClose: 2500 });
      setEditDialogOpen(false);
      return;
    }
    try {
      const formData = new FormData();
      // הוספת שדות האירוע ל-FormData
      Object.entries(editedEvent).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value.toString());
        }
      });
      // הוספת קובץ התמונה אם קיים
      if (thumbnailFile) {
        formData.append('thumbnail', thumbnailFile);
      }

      await eventsService.updateEventWithImage(id, formData);
      setEditDialogOpen(false);
      toast.success(t('EventDetails.update success'), { position: 'top-center', autoClose: 2500 });
    } catch (error) {
      console.error(error);
      toast.error(t('EventDetails.update error'), { position: 'top-center', autoClose: 2500 });
    }
    window.location.reload();
  };

  // Handle creating a new event in the edit dialog
  // This function is called when the user clicks "Create New Event" in the edit dialog
  const handleCreateNewEvent = async (eventData: Partial<Event>) => {
    try {
      const res = await fetch(`${frontendUrl}/api/events`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(eventData),
      });
      if (!res.ok) throw new Error('Failed to create event');
      const newEvent = await res.json();
      const eventId = newEvent.data?.id || newEvent.id;
      console.log('New event created:', newEvent);
      toast.success(t('EventDetails.duplicate success'), { position: 'top-center', autoClose: 2500 });
      setEditDialogOpen(false);
      navigate(`/event/${eventId}`);
    } catch (error) {
      console.error(error);
      toast.error(t('EventDetails.duplicate error'), { position: 'top-center', autoClose: 2500 });
    }
  };
  const BASE_URL = `${frontendUrl}/share`;
  const fullUrl = `${BASE_URL}/${token}`;
  const [copied, setCopied] = useState(false);
  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000); // מחזיר את המצב לאחר 2 שניות
    } catch (err) {
      console.error("שגיאה בהעתקה", err);
    }
  };
  const message = `היי! ראיתי אירוע שיכול לעניין אותך 🎉\n\n${fullUrl}`;
  const whatsappLink = `https://wa.me/?text=${encodeURIComponent(message)}`;
  return (
    <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <div>
        <button
          onClick={() => navigate(`/events?page=${page}`)}
          style={{
            marginBottom: '20px',
            padding: '8px 16px',
            marginRight: '10px',
            backgroundColor: '#007BFF',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          ← {t('EventDetails.back to events')}
        </button>
        <button
          onClick={handleDuplicateEvent}
          style={{
            marginBottom: '20px',
            padding: '8px 16px',
            backgroundColor: '#28A745',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          {t('EventDetails.duplicate event')}
        </button>
        <h2>{t('EventDetails.event details')} </h2>
        {loading && <p>{t('EventDetails.loading details')}...</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}
        {selectedEvent && (
          <div className="max-w-md mx-auto bg-gray-50 p-4 rounded-xl shadow-lg border border-gray-200 mb-6">
            {selectedEvent.thumbnail ? (
              <div className="flex justify-center mb-4">
                <img
                  src={getImageUrl(selectedEvent.thumbnail)}
                  alt={selectedEvent.title}
                  className="max-w-md w-full rounded-xl shadow-md object-cover"
                />
              </div>
            ) : (
              <div className="flex justify-center mb-4 text-gray-400">
                <span>אין תמונה לאירוע זה</span>
              </div>
            )}
            <EventCard event={selectedEvent} />
          </div>
        )}
        <ShowMenu eventId={id !== undefined ? id : "123"} />
        <div className="max-w-md mx-auto bg-gray-50 p-4 rounded-xl shadow-lg border border-gray-200">
          <div className="flex items-center justify-between bg-white px-4 py-3 rounded-lg">
            <span className="text-sm text-gray-700 break-all bg-gray-100 px-3 py-1.5 rounded-full">
              {fullUrl}
            </span>
            <button
              onClick={handleShare}
              title="העתק קישור"
              className="p-2 rounded-full bg-gray-100 hover:bg-gray-200 transition-colors"
            >
              <Square2StackIcon className="h-6 w-6 text-gray-600 hover:text-gray-800 transition-colors" />
            </button>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              title="שתף בוואטסאפ"
            >
              <FaWhatsappIcon className="h-5 w-5 text-green-500 hover:text-green-700 transition" />
            </a>
          </div>
        </div>
        {copied && (
          <div className="fixed bottom-4 right-4 bg-white text-600 text-sm px-4 py-2 rounded shadow-lg z-50">
            הקישור הועתק
          </div>
        )}
        {isOrganizer && (
          <button
            onClick={handleEditEvent}
            className="mt-5 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            {t('EventDetails.edit event')}
          </button>
        )}
      </div>
      {selectedEvent && (
        <EditEvent
          open={isEditDialogOpen}
          onClose={() => setEditDialogOpen(false)}
          onSave={handleSaveChanges}
          onCreateNewEvent={handleCreateNewEvent}
          editedEvent={editedEvent}
          originalEvent={selectedEvent}
          onThumbnailChange={handleThumbnailChange}
          onChange={handleInputChange}

          isDuplicate={isDuplicateMode} // ← זה מה שמסתיר את כפתור השמירה במצב שכפול
          onRemoveThumbnail={handleRemoveThumbnail}
        />
      )}
    </main>
  );
};
export default EventDetails;