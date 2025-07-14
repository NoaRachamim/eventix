// import { Square2StackIcon } from "@heroicons/react/24/outline";
// import { useState } from "react";
// import { useTranslation } from "react-i18next";
// import {EventDetailsView} from '@eventix/shared/src'
// import { FaWhatsapp } from 'react-icons/fa'; // אייקון וואטסאפ
// import React from "react";




// type EventSharedViewProps = {
//   event: EventDetailsView,
//   token: string;
// };

// function EventSharedView({ event ,token}: EventSharedViewProps) {
//   const [copied, setCopied] = useState(false);
//   const { title, datetime, location,DietaryRestriction, joinedCount } = event;
//   const { t }: { t: (key: string) => string } = useTranslation();
//   const BASE_URL = 'http://localhost:3000/share';
//   const fullUrl = `${BASE_URL}/${token}`;

//   const handleShare = async () => {
//   try {
//     await navigator.clipboard.writeText(fullUrl);
//     setCopied(true);
//     setTimeout(() => setCopied(false), 2000); // מחזיר את המצב לאחר 2 שניות
//   } catch (err) {
//     console.error("שגיאה בהעתקה", err);
//   }
// };

//  const date = new Date(datetime);
// const formattedDate = date.toLocaleDateString("he-IL");
// const formattedTime = date.toLocaleTimeString("he-IL", { hour: "2-digit", minute: "2-digit" });

// return (
//   <>
//     <div className="max-w-md mx-auto bg-white shadow-lg rounded-2xl p-6 border border-gray-200">
//       <h2 className="text-2xl font-bold text-gray-800 mb-2">{title}</h2>
//       <p className="text-sm text-gray-500 mb-1">⌚  {formattedDate} |  {formattedTime}</p>
//       <p className="text-sm text-gray-500 mb-3"> 📍  {location}</p>

//       {DietaryRestriction?.length > 0 && (
//         <p className="text-gray-700 mb-4">
//         <span className="font-bold"> 🍴 {t('EventSharedView.dietary')}:</span>
//       {DietaryRestriction.join(" | ")}
//       </p>
//       )}
//      <p className="text-gray-700 mb-4"> 
//      <span className="font-bold"> 👥 {t('EventSharedView.participants')}: </span>
//      {joinedCount}
//       </p>
//       <div className="bg-gray-100 px-3 py-2 rounded-lg flex items-center justify-between gap-2">
//   <span className="text-sm text-gray-700 break-all">{fullUrl}</span>
//   <div className="flex items-center gap-2">
//     <button onClick={handleShare} title="העתק קישור">
//       <Square2StackIcon className="h-5 w-5 text-gray-600 hover:text-gray-800 transition" />
//     </button>
//   </div>
// </div>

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

import React, { useState } from "react";
import { Square2StackIcon } from "@heroicons/react/24/outline";
import { useTranslation } from "react-i18next";
import { EventDetailsView } from "@eventix/shared";
import { FaWhatsapp } from "react-icons/fa";
import type { FC } from "react";



type EventSharedViewProps = {
  event: EventDetailsView,
  token: string;
};

function EventSharedView({ event, token }: EventSharedViewProps) {
  const [copied, setCopied] = useState(false);
  const { title, datetime, location, description, DietaryRestriction, joinedCount } = event;
  const { t }: { t: (key: string) => string } = useTranslation();
  const BASE_URL = 'http://localhost:3001/api/event/share';
  const fullUrl = `${BASE_URL}?token=${token}`;
  const FaWhatsappIcon = FaWhatsapp as unknown as FC<{ className?: string }>;

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("שגיאה בהעתקה", err);
    }
  };

  const date = new Date(datetime);
  const formattedDate = date.toLocaleDateString("he-IL");
  const formattedTime = date.toLocaleTimeString("he-IL", { hour: "2-digit", minute: "2-digit" });

  const message = `היי! ראיתי אירוע שיכול לעניין אותך 🎉\n\n${fullUrl}`;
  const whatsappLink = `https://wa.me/?text=${encodeURIComponent(message)}`;

  return (
    <>
      <div className="max-w-md mx-auto bg-white shadow-lg rounded-2xl p-6 border border-gray-200">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">{title}</h2>
        <p className="text-sm text-gray-500 mb-1">⌚  {formattedDate} |  {formattedTime}</p>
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

        <div className="bg-gray-100 px-3 py-2 rounded-lg flex items-center justify-between gap-2">
          <span className="text-sm text-gray-700 break-all">{fullUrl}</span>
          <button onClick={handleShare} title="העתק קישור">
            <Square2StackIcon className="h-5 w-5 text-gray-600 hover:text-gray-800 transition" />
          </button>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            title="שתף בוואטסאפ"
          >
            {/* <FaWhatsapp className="h-5 w-5 text-green-500 hover:text-green-700 transition" /> */}
            <FaWhatsappIcon className="h-5 w-5 text-green-500 hover:text-green-700 transition" />
          </a>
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



