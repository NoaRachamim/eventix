import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Event } from '@eventix/shared/src/types';
import { fetchAuthenticatedUser } from '../services/usersService';


interface EventCardProps {
  event: Event;
  onClick?: (event: Event) => void;
  onDelete?: (id: string) => void;
  isOrganizer?: boolean;
}

const EventCard: React.FC<EventCardProps> = ({ event, onClick, onDelete, isOrganizer }) => {
    const { t }: { t: (key: string) => string } = useTranslation();
  const [currentUserId, setCurrentUserId] = useState<string | null>(null);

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

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleString('he-IL', {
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
    onDelete?.(event.id);
  };

  return (
    <div
      onClick={() => onClick?.(event)}
      className={`
        relative px-4 pb-4 pt-0 m-2 mt-0 bg-transparent border border-green-600 rounded-lg transition-all duration-200
        ${onClick ? 'hover:bg-gray-100 hover:-translate-y-0.5 hover:shadow-md cursor-pointer' : ''}
        w-full max-w-xl mx-auto
      `}
    >
      {/* Event Title on Border */}
      <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-gray-50 px-2">
        <span className="text-sm font-semibold text-green-600">{event.title}</span>
      </div>


      <p className="my-2 text-lg text-gray-600">
        <strong>{t('EventCard.when')}:</strong> {formatDate(event.datetime)}
      </p>
      <p className="my-2 text-lg text-gray-600">
        <strong>{t('EventCard.where')}:</strong> {event.location}
      </p>
      <p className="my-2 text-lg text-gray-600">
        <strong>{t('EventCard.expected guests')}:</strong> {event.expectedCount}
      </p>
    
      <p className="my-2 text-lg text-gray-600 text-center">
        <strong>{t('EventCard.role')}:</strong>{' '}
        {event.createdBy === currentUserId
          ? t('EventCard.organizer')
          : t('EventCard.participant')}
      </p>
      <p className="my-2 text-lg text-gray-600 text-center">
        <strong>כמות משתתפים מוגבלת?</strong>{' '}
        {event.isLimited ? (
          <span className="text-red-600 font-semibold">כן</span>
        ) : (
          <span className="text-green-600 font-semibold">לא</span>
        )}
      </p>

      {isOrganizer && (
        <button
          onClick={handleDelete}
          className="mt-2 bg-red-600 hover:bg-red-700 text-white font-semibold py-2 px-4 rounded shadow transition-colors duration-150"
        >
          {t('EventCard.delete')}
        </button>
      )}


    </div>
  );
};

export default EventCard;
