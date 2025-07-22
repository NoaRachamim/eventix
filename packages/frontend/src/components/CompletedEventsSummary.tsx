import { useEffect, useState } from 'react';
import eventService from '../services/eventsService'; 

export default function CompletedEventsCard() {
  const [completedCount, setCompletedCount] = useState<number | null>(null);

  useEffect(() => {
    async function fetchCompletedEvents() {
      try {
        const events = await eventService.getCompletedEvents();
        setCompletedCount(events.length); // סופרת את כמות האירועים
      } catch (error) {
        console.error("שגיאה בשליפת אירועים שהושלמו:", error);
      }
    }

    fetchCompletedEvents();
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow p-4 text-center">
      <h2 className="text-lg font-semibold text-gray-700">אירועים שהושלמו</h2>
      <p className="text-3xl text-green-600 mt-2">
        {completedCount !== null ? completedCount : '...'}
      </p>
    </div>
  );
}

