import React from 'react';
import { EventSummary } from '../services/eventsService';
import { User } from '../services/authService';

interface Props {
  event: EventSummary;
}

const EventFullView: React.FC<Props> = ({ event }) => {
  return (
    <div>
      <p>יש לך גישה מלאה לאירוע {event.title}</p>
    </div>
  );
};

export default EventFullView;
