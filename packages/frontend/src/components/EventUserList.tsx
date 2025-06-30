import React, { useEffect, useState } from 'react';
import { Event, MealType } from '../../../shared/src/types';
import { apiService } from '../services/apiServices';


const MEAL_TYPES: MealType[] = [
  'meat', 'dairy', 'vegetarian', 'vegan', 'kosher', 'bbq', 'other'
];

const UserEventsList: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [pageSize, setPageSize] = useState(10);
  const [searchTitle, setSearchTitle] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [selectedMealTypes, setSelectedMealTypes] = useState<MealType[]>([]);
  const [loading, setLoading] = useState(false);

  // טוען אירועים מהשרת עם כל הסינונים
  const fetchEvents = async (filters: any = {}) => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      params.append('pageSize', pageSize.toString());
      if (searchTitle) params.append('title', searchTitle);
      if (fromDate) params.append('fromDate', fromDate);
      if (toDate) params.append('toDate', toDate);
      selectedMealTypes.forEach(type => params.append('mealType', type));
      Object.entries(filters).forEach(([k, v]) => {
        if (v) params.set(k, v as string);
      });
      const { data } = await apiService.get<{ success: boolean; data: Event[] }>('/events/user-events?' + params.toString());
      setEvents(data.data);
    } catch (e) {
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
    // eslint-disable-next-line
  }, []);

  // סינון לפי title
  const handleTitleSearch = () => fetchEvents({ title: searchTitle });

  // סינון לפי fromDate
  const handleFromDateSearch = () => fetchEvents({ fromDate });

  // סינון לפי toDate
  const handleToDateSearch = () => fetchEvents({ toDate });

  // סינון לפי mealTypes
  const handleMealTypesSearch = () => fetchEvents();

  // שינוי pageSize
  const handlePageSizeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPageSize(Number(e.target.value));
  };

  // שינוי בחירה ב-checkbox
  const handleMealTypeChange = (type: MealType) => {
    setSelectedMealTypes(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  return (
    <div className="max-w-2xl mx-auto p-4 bg-white rounded shadow">
      <div className="mb-4 flex gap-2 items-center">
        <input
          type="number"
          min={1}
          className="border rounded px-2 py-1 w-24"
          value={pageSize}
          onChange={handlePageSizeChange}
          placeholder="Page Size"
        />
        <span className="ml-2">גודל עמוד</span>
      </div>

      <div className="mb-4 flex gap-2 items-center">
        <input
          type="text"
          className="border rounded px-2 py-1 flex-1"
          value={searchTitle}
          onChange={e => setSearchTitle(e.target.value)}
          placeholder="חפש לפי כותרת"
        />
        <button
          className="rounded-full bg-blue-500 text-white px-4 py-2 flex items-center"
          onClick={handleTitleSearch}
        >
          <span className="material-icons mr-1">search</span>
          חפש
        </button>
      </div>

      <div className="mb-4 flex gap-2 items-center">
        <input
          type="date"
          className="border rounded px-2 py-1"
          value={fromDate}
          onChange={e => setFromDate(e.target.value)}
        />
        <button
          className="bg-blue-500 text-white px-3 py-1 rounded"
          onClick={handleFromDateSearch}
        >
          חפש מתאריך
        </button>
        <input
          type="date"
          className="border rounded px-2 py-1"
          value={toDate}
          onChange={e => setToDate(e.target.value)}
        />
        <button
          className="bg-blue-500 text-white px-3 py-1 rounded"
          onClick={handleToDateSearch}
        >
          חפש עד תאריך
        </button>
      </div>

      <div className="mb-4">
        <div className="mb-2 font-bold">סנן לפי סוג ארוחה:</div>
        <div className="flex flex-wrap gap-3">
          {MEAL_TYPES.map(type => (
            <label key={type} className="flex items-center gap-1">
              <input
                type="checkbox"
                checked={selectedMealTypes.includes(type)}
                onChange={() => handleMealTypeChange(type)}
              />
              {type}
            </label>
          ))}
        </div>
        <button
          className="mt-2 bg-green-500 text-white px-4 py-1 rounded"
          onClick={handleMealTypesSearch}
        >
          אישור
        </button>
      </div>

      <div>
        {loading ? (
          <div>טוען אירועים...</div>
        ) : (
          events.length === 0 ? (
            <div>לא נמצאו אירועים</div>
          ) : (
            <ul>
              {events.map(event => (
                <li key={event.id} className="border-b py-2">
                  <div className="font-bold">{event.title}</div>
                  <div>{event.datetime && new Date(event.datetime).toLocaleString()}</div>
                  <div>{event.mealType}</div>
                </li>
              ))}
            </ul>
          )
        )}
      </div>
    </div>
  );
};

export default UserEventsList;