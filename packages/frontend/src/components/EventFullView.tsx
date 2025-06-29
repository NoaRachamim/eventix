import React from 'react';
import {EventDetailsView} from '@eventix/shared'

interface Props {
  event: EventDetailsView;
}

const EventFullView: React.FC<Props> = ({ event }) => {
  return (
    <div>
      <p>יש לך גישה מלאה לאירוע {event.title}</p>
    </div>
  );
};

export default EventFullView;
