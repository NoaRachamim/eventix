import React from 'react';
import { EventSummary } from '../services/eventsService';

interface Props {
  event: EventSummary;
}

const EventPreview: React.FC<Props> = ({ event }) => {
  return (
    <div>
      <p>הצטרף לאירוע "{event.title}" כדי לראות את כל התוכן!</p>
    </div>
  );
};

export default EventPreview;
