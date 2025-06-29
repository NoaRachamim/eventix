import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { fetchEventByToken } from "../services/eventsService";
import EventPreview from './EventPreview';
import EventFullView from "./EventFullView";
import EventExpired from "./EventExpired";
import EventShareView from "./EventShareView";
import {EventDetailsView} from '@eventix/shared'


const EventShareRouter: React.FC = () => {
    const [event, setEvent] = useState<EventDetailsView | null>(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isExpired, setIsExpired] = useState(false);
    const [searchParams] = useSearchParams();
    const token = searchParams.get("token") || '';
  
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
      <EventShareView event={event} token={token}/>
      {isAuthenticated ? (
        <EventFullView event={event} />
      ) : (
        <EventPreview />
      )}
    </div>
  );
};
export default EventShareRouter;






