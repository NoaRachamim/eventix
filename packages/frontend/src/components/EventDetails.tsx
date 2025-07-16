// import { useEffect, useState } from 'react';
// import { useLocation, useNavigate, useParams } from 'react-router-dom';
// import { Event} from '@eventix/shared';
// import EventCard from './EventCard';
// import EditEvent from './EditEvent';
// import eventsService from '../services/eventsService';
// import { useTranslation } from 'react-i18next';
// import { fetchAuthenticatedUser } from '../services/usersService';
// import ShowMenu from './ShowMenu';
// import { ToastContainer, toast } from 'react-toastify';
// import 'react-toastify/dist/ReactToastify.css';
// import { Square2StackIcon } from '@heroicons/react/24/outline';

// const EventDetails = () => {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const { t }: { t: (key: string) => string } = useTranslation();

//   const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);
//   const [isEditDialogOpen, setEditDialogOpen] = useState(false);
//   const [editedEvent, setEditedEvent] = useState<Partial<Event>>({});
//   const [currentUserId, setCurrentUserId] = useState<string | null>(null);

//   // Fetch the current user ID to check if the user is the organizer of the event
//   useEffect(() => {
//     const loadUser = async () => {
//       try {
//         const user = await fetchAuthenticatedUser();
//         setCurrentUserId(user?.id);
//       } catch (err) {
//         console.error('Failed to fetch current user', err);
//       }
//     };
//     loadUser();
//   }, []);

//   useEffect(() => {
//     if (!id) return;
//     const loadEventDetails = async () => {
//       try {
//         setLoading(true);
//         setError(null);
//         const data = await eventsService.getEventById(id,false);
//         setSelectedEvent(data);
//       } catch (err) {
//         setError(err instanceof Error ? err.message : 'Error loading event data');
//       } finally {
//         setLoading(false);
//       }
//     };
//     loadEventDetails(); 
//   }, [id]);


//   const isOrganizer = selectedEvent?.createdBy === currentUserId;
//   console.log('createdBy:', selectedEvent?.createdBy, 'currentUserId:', currentUserId);

//   // Handle input changes in the edit dialog
//   const handleInputChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
//   ) => {
//     const { name, value, type } = e.target;

//     const parsedValue =
//       type === 'number'
//         ? Number(value)
//         : name === 'isLimited'
//           ? (e.target as HTMLInputElement).checked
//           : value;

//     setEditedEvent((prev) => ({
//       ...prev,
//       [name]: parsedValue,
//     }));
//   };

//   // Handle saving changes in the edit dialog
//   const handleSaveChanges = async () => {
//     if (!id) return;

//     if (Object.keys(editedEvent).length === 0) {
//       toast.warn(t('EventDetails.no changes made'), { position: 'top-center', autoClose: 2500 });
//       setEditDialogOpen(false);
//       return;
//     }

//     try {
//       const updatedEvent = { ...selectedEvent!, ...editedEvent };
//       await eventsService.updateEvent(id, updatedEvent);
//       setSelectedEvent(updatedEvent);
//       setEditDialogOpen(false);
//       toast.success(t('EventDetails.update success'), { position: 'top-center', autoClose: 2500 });
//     } catch (error) {
//       console.error(error);
//       toast.error(t('EventDetails.update error'), { position: 'top-center', autoClose: 2500 });
//     }
//   };

//   // Handle creating a new event in the edit dialog
//   // This function is called when the user clicks "Create New Event" in the edit dialog
//   const handleCreateNewEvent = async (eventData: Partial<Event>) => {
//     try {
//       const res = await fetch('http://localhost:3000/api/events', {
//         method: 'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify(eventData),
//       });

//       if (!res.ok) throw new Error('Failed to create event');

//       const newEvent = await res.json();
//       const eventId = newEvent.data?.id || newEvent.id;
//       console.log('New event created:', newEvent);

//       toast.success(t('EventDetails.duplicate success'), { position: 'top-center', autoClose: 2500 });
//       setEditDialogOpen(false);
//       navigate(`/event/${eventId}`);
//     } catch (error) {
//       console.error(error);
//       toast.error(t('EventDetails.duplicate error'), { position: 'top-center', autoClose: 2500 });
//     }
//   };
 
//    const location = useLocation();
//   const fullUrl = window.location.origin + location.pathname + location.search;
//   const [copied, setCopied] = useState(false);
//   const handleShare = async () => {

//     try {
//       await navigator.clipboard.writeText(fullUrl);
//       setCopied(true);
//       setTimeout(() => setCopied(false), 2000); // מחזיר את המצב לאחר 2 שניות
//     } catch (err) {
//       console.error("שגיאה בהעתקה", err);
//     }
//   };


//   return (
//     <main className="max-w-5xl mx-auto p-6">
//       <div>
//         <button
//           onClick={() => navigate('/events')}
//           className="mb-5 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
//         >
//           ← {t('EventDetails.back to events')}
//         </button>
//         <h2>{t('EventDetails.event details')} </h2>
//         {loading && <p>{t('EventDetails.loading details')}...</p>}
//         {error && <p style={{ color: 'red' }}>{error}</p>}
//         {selectedEvent && <EventCard event={selectedEvent} />}
//         <ShowMenu eventId={id != undefined ? id : "123"} />

//         <div className="max-w-md mx-auto bg-white shadow-lg rounded-2xl p-6 border border-gray-200">
//           <div className="bg-gray-100 px-3 py-2 rounded-lg flex items-center justify-between">
//             <span className="text-sm text-gray-700 break-all">{fullUrl}</span>
//             <button onClick={handleShare} title="העתק קישור">
//               <Square2StackIcon className="h-5 w-5 text-gray-600 hover:text-gray-800 transition" />
//             </button>
//           </div>
//         </div>
//         {copied && (
//           <div className="fixed bottom-4 right-4 bg-white text-600 text-sm px-4 py-2 rounded shadow-lg z-50">
//             הקישור הועתק
//           </div>
//         )}

//         {isOrganizer && (
//           <button
//             onClick={() => setEditDialogOpen(true)}
//             className="mt-5 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
//           >
//             {t('EventDetails.edit event')}
//           </button>
//         )}
//       </div>

//       {selectedEvent && (
//         <EditEvent
//           open={isEditDialogOpen}
//           onClose={() => setEditDialogOpen(false)}
//           onSave={handleSaveChanges}
//           onCreateNewEvent={handleCreateNewEvent}
//           editedEvent={editedEvent}
//           originalEvent={selectedEvent}
//           onChange={handleInputChange}
//         />
//       )}
//       <ToastContainer />
//     </main>

//   );
// };

// export default EventDetails;

import { Event } from '@eventix/shared';
import { Square2StackIcon } from '@heroicons/react/24/outline';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import eventsService from '../services/eventsService';
import { getTokenForEvent } from '../services/shareLinkService';
import { fetchAuthenticatedUser } from '../services/usersService';
import EditEvent from './EditEvent';
import EventCard from './EventCard';
import ShowMenu from './ShowMenu';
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
  const [token, setToken] = useState<string | null>(null);
  // Fetch the current user ID to check if the user is the organizer of the event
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
  useEffect(() => {
    if (!id) return;
    const loadEventDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await eventsService.getEventById(id, false);
        setSelectedEvent(data);
        const tokenFromServer = await getTokenForEvent(id);
        console.log("Fetched token:", tokenFromServer);
        setToken(tokenFromServer);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error loading event data');
      } finally {
        setLoading(false);
      }
    };
    loadEventDetails();
  }, [id]);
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
  // עריכה רגילה
  const handleEditEvent = () => {
    if (selectedEvent) {
      setEditedEvent(selectedEvent);
      setIsDuplicateMode(false); // עריכה רגילה
      setEditDialogOpen(true);
    }
  };
  const isOrganizer = selectedEvent?.createdBy === currentUserId;
  ; const canDuplicateEvent = true; // אפשר לכולם לשכפל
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
    if (Object.keys(editedEvent).length === 0) {
      toast.warn(t('EventDetails.no changes made'), { position: 'top-center', autoClose: 2500 });
      setEditDialogOpen(false);
      return;
    }
    try {
      const updatedEvent = { ...selectedEvent!, ...editedEvent };
      await eventsService.updateEvent(id, updatedEvent);
      setSelectedEvent(updatedEvent);
      setEditDialogOpen(false);
      toast.success(t('EventDetails.update success'), { position: 'top-center', autoClose: 2500 });
    } catch (error) {
      console.error(error);
      toast.error(t('EventDetails.update error'), { position: 'top-center', autoClose: 2500 });
    }
  };
  // Handle creating a new event in the edit dialog
  // This function is called when the user clicks "Create New Event" in the edit dialog
  const handleCreateNewEvent = async (eventData: Partial<Event>) => {
    try {
      const res = await fetch('http://localhost:3000/api/events', {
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
  const BASE_URL = 'http://localhost:3000/share';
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
  return (
    <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <div>
        <button
          onClick={() => navigate('/events')}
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
        {selectedEvent && <EventCard event={selectedEvent} />}
        <ShowMenu eventId={id != undefined ? id : "123"} />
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
          onChange={handleInputChange}
          isDuplicate={isDuplicateMode} // ← זה מה שמסתיר את כפתור השמירה במצב שכפול
        />
      )}
      <ToastContainer />
    </main>
  );
};
export default EventDetails;