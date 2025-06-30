import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import fetchEventDetails from '../services/eventsService';
import { Event } from '@eventix/shared';
import EventCard from './EventCard';
import EditEvent from './EditEvent';

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isEditDialogOpen, setEditDialogOpen] = useState(false);
  const [editedEvent, setEditedEvent] = useState<Partial<Event>>({});
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);

  // Load current user once
  useEffect(() => {
    // const fetchCurrentUser = async () => {
    //   try {
    //     const res = await fetch('/auth/user', {
    //       method: 'GET',
    //       credentials: 'include',
    //     });
    //     const data = await res.json();
    //     setCurrentUserId(data?.id);
    //   } catch (err) {
    //     console.error('Failed to fetch current user', err);
    //   }
    // };

    // fetchCurrentUser();
    setCurrentUserId("1ca62447-e5e3-4188-b18d-1a3373bd9100"); // Mock current user ID for testing
  }, []);

  // Load event details
  useEffect(() => {
    if (!id) return;

    const loadEventDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchEventDetails.getEventById(id);
        setSelectedEvent(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Error loading event data');
      } finally {
        setLoading(false);
      }
    };

    loadEventDetails();
  }, [id]);

  const isOrganizer = selectedEvent?.createdBy === currentUserId;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setEditedEvent((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveChanges = () => {
    // TODO: Send updated data to backend
    setSelectedEvent((prev) => ({ ...prev!, ...editedEvent }));
    setEditDialogOpen(false);
  };


/*

//   const handleCreateNewEvent = async (eventData: Partial<Event>) => {
//   try {
//     const res = await fetch('http://localhost:3000/api/events', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify(eventData),
//     });

//     if (!res.ok) {
//       throw new Error('Failed to create event');
//     }

//     const newEvent = await res.json();
//     alert('אירוע חדש נוצר בהצלחה!');
//     console.log('Created event:', newEvent);
//   } catch (error) {
//     console.error(error);
//     alert('שגיאה ביצירת אירוע חדש');
//   }
// };
  const handleCreateNewEvent = async (eventData: Partial<Event>) => {
    try {
      const res = await fetch('http://localhost:3000/api/events', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(eventData),
      });

      if (!res.ok) throw new Error('Failed to create event');

      const newEvent = await res.json();

      alert('אירוע חדש נוצר בהצלחה!');

      // הפניה לדף האירוע החדש
      navigate(`/events/${newEvent.id}`);
    } catch (error) {
      console.error(error);
      alert('שגיאה ביצירת אירוע חדש');
    }
  };
*/

  return (
    <main className="max-w-5xl mx-auto p-6">
      <div>
        <button
          onClick={() => navigate('/')}
          className="mb-5 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          ← Back to Events
        </button>

        <h2 className="text-2xl font-bold mb-4">Event Details</h2>

        {loading && <p className="text-center text-gray-500">Loading event details...</p>}
        {error && <p className="text-red-600">{error}</p>}
        {selectedEvent && <EventCard event={selectedEvent} />}

        {isOrganizer && (
          <button
            onClick={() => setEditDialogOpen(true)}
            className="mt-5 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            Edit Event
          </button>
        )}
      </div>

      {selectedEvent && (
        <EditEvent
          open={isEditDialogOpen}
          onClose={() => setEditDialogOpen(false)}
          onSave={handleSaveChanges}
         /* onCreateNewEvent={handleCreateNewEvent}*/
          editedEvent={editedEvent}
          originalEvent={selectedEvent}
          onChange={handleInputChange}
        />
      )}
    </main>
  );
};

export default EventDetails;
