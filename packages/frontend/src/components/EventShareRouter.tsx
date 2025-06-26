import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { fetchEventByToken, EventSummary } from "../services/eventsService";
import EventPreview from './EventPreview';
import EventFullView from "./EventFullView";
import EventExpired from "./EventExpired";
import EventShareView from "./EventShareView";

const EventShareRouter: React.FC = () => {
    const [event, setEvent] = useState<EventSummary | null>(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isExpired, setIsExpired] = useState(false);
    const [searchParams] = useSearchParams();
    const token = searchParams.get("token");
  
    useEffect(() => {
      if (!token) {
        setIsExpired(true);
        return;
      }
  
      fetchEventByToken(token)
      .then((res) => {
        setEvent(res.event);
        setIsAuthenticated(res.isAuthenticated);
      })
      .catch((err) => {
        console.warn("error:", err.message);
        setIsExpired(true);
      });
  }, [token]);

  if (isExpired) return <EventExpired />;
  if (!event) return <div>טוען את פרטי האירוע...</div>;

  return (
    <div>
      <EventShareView event={event} />
      {isAuthenticated ? (
        <EventFullView event={event} />
      ) : (
        <EventPreview event={event} />
      )}
    </div>
  );
};
export default EventShareRouter;




//   const fullMappedEvent = mapKeys<Event>(event, columnMappings.events.toCamel);
//   const mappedEvent: PublicEvent = {
//     id: fullMappedEvent.id,
//     title: fullMappedEvent.title,
//     datetime: fullMappedEvent.datetime,
//     location: fullMappedEvent.location,
//     mealType: fullMappedEvent.mealType,
//   };




