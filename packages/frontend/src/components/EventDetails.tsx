import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { fetchEventDetails } from '../services/eventsService';
import { Event } from '@eventix/shared/src/types';
import EventCard from './EventCard';
import ShowMenu from './ShowMenu';

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadEventDetails = async () => {
      if (!id) return;
      try {
        setLoading(true);
        setError(null);
        const data = await fetchEventDetails(id);     
        setSelectedEvent(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'שגיאה בטעינת פרטי האירוע');
      } finally {
        setLoading(false);
      }
    };

    loadEventDetails();
  }, [id]);

  return (
    <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <div>
        <button
          onClick={() => navigate('/events')}
          style={{
            marginBottom: '20px',
            padding: '8px 16px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          ← Back to Events
        </button>
        <h2>Event Details</h2>
        {loading && <p>Loading details...</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}
        {selectedEvent && <EventCard event={selectedEvent} />}
        <ShowMenu eventId={id!=undefined?id:"123"}/>
      </div>
    </main>
  );
};

export default EventDetails;