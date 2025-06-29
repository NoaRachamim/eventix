// import React from 'react';
// import { EventSummary } from '../services/eventsService';

// interface Props {
//   event: EventSummary;
//   token: string;

// }

// const EventShareView: React.FC<Props> = ({ event, token})  => {
//   return (
//     <div>
//       <h1>{event.title}</h1>
//       <p>{event.description}</p>
//       {/* <p>תאריך: {event.date}</p> */}
//     </div>
//   );
// };

// export default EventShareView;


import { Square2StackIcon } from "@heroicons/react/24/outline";
import { useState } from "react";
import { useTranslation } from "react-i18next";
import {EventDetailsView} from '@eventix/shared'


type EventSharedViewProps = {
  event: EventDetailsView,
  token: string;
};

function EventSharedView({ event ,token}: EventSharedViewProps) {
  const [copied, setCopied] = useState(false);
  const { title, datetime, location,DietaryRestriction, joinedCount } = event;
  const { t }: { t: (key: string) => string } = useTranslation();
  const BASE_URL = 'http://localhost:3001/api/event/share';
  const fullUrl = `${BASE_URL}?token=${token}`;

  const handleShare = async () => {
  try {
    await navigator.clipboard.writeText(fullUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000); // מחזיר את המצב לאחר 2 שניות
  } catch (err) {
    console.error("שגיאה בהעתקה", err);
  }
};

  const date = datetime.toLocaleDateString("he-IL");
  const time = datetime.toLocaleTimeString("he-IL", { hour: "2-digit", minute: "2-digit" });

return (
  <>
    <div className="max-w-md mx-auto bg-white shadow-lg rounded-2xl p-6 border border-gray-200">
      <h2 className="text-2xl font-bold text-gray-800 mb-2">{title}</h2>
      <p className="text-sm text-gray-500 mb-1">⌚  {date} |  {time}</p>
      <p className="text-sm text-gray-500 mb-3"> 📍  {location}</p>

      {DietaryRestriction?.length > 0 && (
        <p className="text-gray-700 mb-4">
        <span className="font-bold"> 🍴 {t('EventSharedView.dietary')}:</span>
      {DietaryRestriction.join(" | ")}
      </p>
      )}
     <p className="text-gray-700 mb-4"> 
     <span className="font-bold"> 👥 {t('EventSharedView.participants')}: </span>
     {joinedCount}
      </p>
      <div className="bg-gray-100 px-3 py-2 rounded-lg flex items-center justify-between">
        <span className="text-sm text-gray-700 break-all">{fullUrl}</span>
        <button onClick={handleShare} title="העתק קישור">
          <Square2StackIcon className="h-5 w-5 text-gray-600 hover:text-gray-800 transition" />
        </button>
      </div>
    </div>

    {copied && (
      <div className="fixed bottom-4 right-4 bg-white text-600 text-sm px-4 py-2 rounded shadow-lg z-50">
        הקישור הועתק
      </div>
    )}
  </>
);

}

export default EventSharedView;