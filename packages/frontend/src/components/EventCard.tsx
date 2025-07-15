import React, { useTransition } from 'react';
import { useTranslation } from 'react-i18next';
import { ExclamationTriangleIcon } from '@heroicons/react/24/outline';
import { CheckCircleIcon } from 'lucide-react';
import { Event } from '@eventix/shared';

interface EventCardProps {
  event: Event;
  onClick?: (event: Event) => void;
  onDelete?: (id: string) => void;
  isOrganizer?: boolean;
}
const EventCard: React.FC<EventCardProps> = ({ event, onClick, onDelete, isOrganizer }) => {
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
  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onDelete)
      onDelete?.(event.id);
  }
  return (
    <div
      className="event-card"
      onClick={() => onClick?.(event)}
      style={{
        border: '1px solid #ddd',
        borderRadius: '8px',
        padding: '16px',
        margin: '8px',
        backgroundColor: '#F9F9F9',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'all 0.2s ease',
      }}
      onMouseEnter={(e) => {
        if (onClick) {
          e.currentTarget.style.backgroundColor = '#F0F0F0';
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.1)';
        }
      }}
      onMouseLeave={(e) => {
        if (onClick) {
          e.currentTarget.style.backgroundColor = '#F9F9F9';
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
        <strong>{t('EventCard.meal type')}:</strong> {event.mealType}
      </p>
      <p style={{ margin: '4px 0', color: '#666' }}>
        <strong>{t('EventCard.role')}:</strong> participant
      </p>
      {/* <p style={{ margin: '4px 0', color: '#666' }}
        className={`flex items-center gap-2 mt-2 text-sm ${event.isLimited ? 'text-red-600' : 'text-gray-600'}`}>
        {event.isLimited ? (
          <ExclamationTriangleIcon className="w-5 h-5 text-red-600 shrink-0" />
        ) : (
          <CheckCircleIcon className="w-5 h-5 text-green-500 shrink-0" />
        )}
        <span className="leading-tight">
          <strong>האם האירוע מוגבל:</strong>{' '}
          {event.isLimited ? 'האירוע מוגבל' : 'לא מוגבל'}
        </span>
      </p> */}
      <p
  className={`flex justify-center items-center gap-2 mt-2 text-sm ${
    event.isLimited ? 'text-red-600' : 'text-gray-600'
  }`}
>
  {event.isLimited ? (
    <ExclamationTriangleIcon className="w-5 h-5 text-red-600 shrink-0" />
  ) : (
    <CheckCircleIcon className="w-5 h-5 text-green-500 shrink-0" />
  )}
  <span className="leading-tight text-center">
    <strong>האם האירוע מוגבל:</strong>{' '}
    {event.isLimited ? 'האירוע מוגבל' : 'לא מוגבל'}
  </span>
</p>
      {isOrganizer && (
        <button
          onClick={handleDelete}
          className="mt-2 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded shadow transition-colors duration-150"
        >
          {t('EventCard.delete')}
        </button>
      )}
      {/* <p style={{ margin: '4px 0', color: '#666' }}>
        <strong>Is Limited:</strong> {event.isLimited}
      </p> */}
      <p style={{ margin: '4px 0', fontSize: '12px', color: '#999' }}>
        {t('EventCard.id')}: {event.id}
      </p>
       
    </div>
  );
};
export default EventCard;