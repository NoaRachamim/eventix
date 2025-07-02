import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Event } from '@eventix/shared';
import EventCard from './EventCard';
import EditEvent from './EditEvent';
import eventsService from '../services/eventsService';
import { useTranslation } from 'react-i18next';
import { fetchAuthenticatedUser } from '../services/usersService';
import ShowMenu from './ShowMenu';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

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
    setCurrentUserId("1ca62447-e5e3-4188-b18d-1a3373bd9100"); // Temporary hardcoded user ID for testing
  }, []);

  useEffect(() => {
    if (!id) return;
    const loadEventDetails = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await eventsService.getEventById(id);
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

  return (
    <main className="max-w-5xl mx-auto p-6">
      <div>
        <button
          onClick={() => navigate('/events')}
          className="mb-5 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          ← {t('EventDetails.back to events')}
        </button>
        <h2>{t('EventDetails.event details')} </h2>
        {loading && <p>{t('EventDetails.loading details')}...</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}
        {selectedEvent && <EventCard event={selectedEvent} />}
        <ShowMenu eventId={id!=undefined?id:"123"}/>

        {isOrganizer && (
          <button
            onClick={() => setEditDialogOpen(true)}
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
        />
      )}
      <ToastContainer />
    </main>

  );
};

export default EventDetails;
