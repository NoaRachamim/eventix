import React, { useTransition } from 'react';
import { useTranslation } from 'react-i18next';
import { Event } from '@eventix/shared';

interface EventCardProps {
  event: Event;
  onClick?: (event: Event) => void;
  onDelete?: (id: string) => void;
  isOrganizer?: boolean;
}

const EventCard: React.FC<EventCardProps> = ({ event, onClick }) => {
  const { t }: { t: (key: string) => string } = useTranslation();
  const formatDate = (date: Date) => {
    return new Date(date).toLocaleString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div 
      className="event-card"
      onClick={() => onClick?.(event)}
      style={{
        border: '1px solid #ddd',
        borderRadius: '8px',
        padding: '16px',
        margin: '8px',
        backgroundColor: '#f9f9f9',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'all 0.2s ease',
      }}
      onMouseEnter={(e) => {
        if (onClick) {
          e.currentTarget.style.backgroundColor = '#f0f0f0';
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
        }
      }}
      onMouseLeave={(e) => {
        if (onClick) {
          e.currentTarget.style.backgroundColor = '#f9f9f9';
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = 'none';
        }
      }}
    >
      <h3 style={{ margin: '0 0 8px 0', color: '#333' }}>{event.title}</h3>

      <p style={{ margin: '4px 0', color: '#666' }}>
        <strong>{t('EventCard.when')}:</strong> {formatDate(event.datetime)}
      </p>
      <p style={{ margin: '4px 0', color: '#666' }}>
        <strong>{t('EventCard.where')}:</strong> {event.location}
      </p>
      <p style={{ margin: '4px 0', color: '#666' }}>
        <strong>{t('EventCard.expected guests')}:</strong> {event.expectedCount}
      </p> 
      <p style={{ margin: '4px 0', color: '#666' }}>
        <strong>{t('EventCard.role')}:</strong> participant
      </p>
      {/* <p style={{ margin: '4px 0', color: '#666' }}>
        <strong>Is Limited:</strong> {event.isLimited}
      </p> */}
      <p style={{ margin: '4px 0', fontSize: '12px', color: '#999' }}>
        {t('EventCard.when')}: {event.id}
      </p>
       
    </div>
  );
};

export default EventCard; 