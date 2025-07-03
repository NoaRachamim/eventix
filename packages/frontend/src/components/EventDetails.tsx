import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import eventsService from '../services/eventsService';
import { Event } from '@eventix/shared';
import EventCard from './EventCard';
import { useTranslation } from 'react-i18next';

const EventDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { t }: { t: (key: string) => string } = useTranslation();
  useEffect(() => {
    const loadEventDetails = async () => {
      if (!id) return;
      try {
        setLoading(true);
        setError(null);
        const data = await eventsService.getEventById(id);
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
          onClick={() => navigate('/')}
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
          ← {t('EventDetails.back to events')}
        </button>
        <h2>{t('EventDetails.event details')} </h2>
        {loading && <p>{t('EventDetails.loading details')}...</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}
        {selectedEvent && <EventCard event={selectedEvent} />}
      </div>
    </main>

  );
};

export default EventDetails;