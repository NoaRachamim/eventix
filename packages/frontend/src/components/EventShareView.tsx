import React from 'react';
import { EventSummary } from '../services/eventsService';

interface Props {
  event: EventSummary;
}

const EventShareView: React.FC<Props> = ({ event }) => {
  return (
    <div>
      <h1>{event.title}</h1>
      <p>{event.description}</p>
      <p>תאריך: {event.date}</p>
    </div>
  );
};

export default EventShareView;



//////////קומפוננטה מוכנה של שלום

// import React from "react";
// import { Square2StackIcon } from "@heroicons/react/24/outline";//ייבוא האיקון המתאים
// import { useState } from "react";
// import { title } from "process";
// import { useTranslation } from "react-i18next";
// type EventDetailsView = {
//   title: string;
//   datetime: Date;
//   location: string;
//   description: string;
//   DietaryRestriction:string[];
//   joinedCount: number;
//   shareUrl: string;
// };
// type EventSharedViewProps = {
//   myDetailsView: EventDetailsView;
// };
// function EventSharedView({ myDetailsView }: EventSharedViewProps) {
//   const [copied, setCopied] = useState(false);
//   const { title, datetime, location, description,DietaryRestriction, joinedCount, shareUrl } = myDetailsView;
//   const { t }: { t: (key: string) => string } = useTranslation();
//   const handleShare = async () => {
//   try {
//     await navigator.clipboard.writeText(shareUrl);
//     setCopied(true);
//     setTimeout(() => setCopied(false), 2000); // מחזיר את המצב לאחר 2 שניות
//   } catch (err) {
//     console.error("שגיאה בהעתקה", err);
//   }
// };
//   const date = datetime.toLocaleDateString("he-IL");
//   const time = datetime.toLocaleTimeString("he-IL", { hour: "2-digit", minute: "2-digit" });
// return (
//   <>
//     <div className="max-w-md mx-auto bg-white shadow-lg rounded-2xl p-6 border border-gray-200">
//       <h2 className="text-2xl font-bold text-gray-800 mb-2">{title}</h2>
//       <p className="text-sm text-gray-500 mb-1">:watch:  {date} |  {time}</p>
//       <p className="text-sm text-gray-500 mb-3"> :round_pushpin:  {location}</p>
//       <p className="text-gray-700 mb-4">{description}</p>
//       {DietaryRestriction?.length > 0 && (
//         <p className="text-gray-700 mb-4">
//         <span className="font-bold"> :fork_and_knife: {t('EventSharedView.dietary')}:</span>
//       {DietaryRestriction.join(" | ")}
//       </p>
//       )}
//      <p className="text-gray-700 mb-4">
//      <span className="font-bold"> :busts_in_silhouette: {t('EventSharedView.participants')}: </span>
//      {joinedCount}
//       </p>
//       <div className="bg-gray-100 px-3 py-2 rounded-lg flex items-center justify-between">
//         <span className="text-sm text-gray-700 break-all">{shareUrl}</span>
//         <button onClick={handleShare} title="העתק קישור">
//           <Square2StackIcon className="h-5 w-5 text-gray-600 hover:text-gray-800 transition" />
//         </button>
//       </div>
//     </div>
//     {copied && (
//       <div className="fixed bottom-4 right-4 bg-white text-600 text-sm px-4 py-2 rounded shadow-lg z-50">
//         הקישור הועתק
//       </div>
//     )}
//   </>
// );
// }
// export default EventSharedView;