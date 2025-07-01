
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Event, MealType } from '../../../shared/src/types';
import { apiService } from '../services/apiServices';
import EventCard from './EventCard';

const MEAL_TYPES: MealType[] = [
  'meat', 'dairy', 'vegetarian', 'vegan', 'kosher', 'bbq', 'other'
];

const UserEventsList: React.FC = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pageSize, setPageSize] = useState(10);
  const [searchTitle, setSearchTitle] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [selectedMealTypes, setSelectedMealTypes] = useState<MealType[]>([]);
  const [sortMenuOpen, setSortMenuOpen] = useState(false);
  const [sortSubMenu, setSortSubMenu] = useState<null | 'name' | 'date' | 'mealType'>(null);

  const navigate = useNavigate();

  const fetchEvents = async (filters: any = {}) => {
    setLoading(true);
    setError(null);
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
    } catch (e: any) {
      setError(e?.message || 'שגיאה בטעינת אירועים');
      setEvents([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
    // eslint-disable-next-line
  }, []);

  const handleTitleSearch = () => fetchEvents({ title: searchTitle });
  const handleFromDateSearch = () => fetchEvents({ fromDate });
  const handleToDateSearch = () => fetchEvents({ toDate });
  const handleMealTypesSearch = () => fetchEvents();
  const handlePageSizeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPageSize(Number(e.target.value));
  };
  const handleMealTypeChange = (type: MealType) => {
    setSelectedMealTypes(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  };

  // פונקציות מיון
  const handleSortByName = async () => {
    await fetchEvents({ sort: 'name' });
  };
  const handleSortByNameDescending = async () => {
    await fetchEvents({ sort: 'nameDescending' });
  };
  const handleSortByDate = async () => {
    await fetchEvents({ sort: 'date' });
  };
  const handleSortByDateDescending = async () => {
    await fetchEvents({ sort: 'dateDescending' });
  };
  const handleSortByMealType = async () => {
    await fetchEvents({ sort: 'mealType' });
  };
  const handleSortByMealTypeDescending = async () => {
    await fetchEvents({ sort: 'mealTypeDescending' });
  };

  // תפריט מיון
  const closeMenus = () => {
    setSortMenuOpen(false);
    setSortSubMenu(null);
  };

  useEffect(() => {
    if (!sortMenuOpen) return;
    const handler = () => closeMenus();
    window.addEventListener('click', handler);
    return () => window.removeEventListener('click', handler);
  }, [sortMenuOpen]);

  return (
    <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'row-reverse',
          alignItems: 'flex-start',
          marginBottom: '20px'
        }}
      >
        {/* סיידבר ימני - סינון לפי סוג ארוחה */}
        <aside style={{
          minWidth: 60,
          margin: 0,
          padding: 0,
          height: '100%',
          boxSizing: 'border-box'
        }}>
          <div style={{ fontWeight: 'bold', marginBottom: 8, fontSize: 15, textAlign: 'right' }}>
            סנן לפי סוג ארוחה:
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {MEAL_TYPES.map(type => (
              <label key={type} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 14 }}>
                <input
                  type="checkbox"
                  checked={selectedMealTypes.includes(type)}
                  onChange={() => handleMealTypeChange(type)}
                  style={{ margin: 0 }}
                />
                {type}
              </label>
            ))}
          </div>
          <button
            style={{
              marginTop: 10,
              background: '#17a2b8',
              color: 'white',
              border: 'none',
              borderRadius: 4,
              padding: '6px 10px',
              width: '100%',
              fontSize: 14
            }}
            onClick={handleMealTypesSearch}
          >
            אישור
          </button>
        </aside>

        {/* תוכן ראשי */}
        <section style={{ flex: 1 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'flex-start',
              alignItems: 'center',
              marginBottom: '20px',
              gap: '16px'
            }}
          >
            <button
              onClick={() => fetchEvents()}
              disabled={loading}
              style={{
                padding: '8px 16px',
                backgroundColor: loading ? '#ccc' : '#007bff',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: loading ? 'not-allowed' : 'pointer'
              }}
            >
              {loading ? 'טוען...' : 'רענן'}
            </button>
            <h2 style={{ margin: 0 }}>האירועים שלי ({events.length})</h2>
          </div>

          {/* תפריט מיון חדש */}
          <div style={{ marginBottom: '40px', position: 'relative', zIndex: 10 }}>
            <button
              style={{
                fontSize: 20,
                padding: '12px 40px',
                border: '2px solid #007bff',
                borderRadius: 12,
                background: 'white',
                color: '#007bff',
                fontWeight: 'bold',
                cursor: 'pointer',
                minWidth: 120
              }}
              onClick={e => {
                e.stopPropagation();
                setSortMenuOpen(v => !v);
                setSortSubMenu(null);
              }}
            >
              מיין
            </button>
            {sortMenuOpen && (
              <div
                style={{
                  position: 'absolute',
                  top: 55,
                  right: 0,
                  background: 'white',
                  border: '1px solid #ccc',
                  borderRadius: 8,
                  boxShadow: '0 4px 16px #0001',
                  minWidth: 180,
                  padding: 0
                }}
                onClick={e => e.stopPropagation()}
              >
                {/* תפריט ראשי */}
                {!sortSubMenu && (
                  <div>
                    <div
                      style={menuItemStyle}
                      onClick={() => setSortSubMenu('name')}
                    >
                      מיין לפי שם
                    </div>
                    <div
                      style={menuItemStyle}
                      onClick={() => setSortSubMenu('date')}
                    >
                      מיין לפי תאריך
                    </div>
                    <div
                      style={menuItemStyle}
                      onClick={() => setSortSubMenu('mealType')}
                    >
                      מיין לפי סוג הארוחה
                    </div>
                  </div>
                )}
                {/* תת-תפריט שם */}
                {sortSubMenu === 'name' && (
                  <div>
                    <div style={menuItemStyle} onClick={() => { handleSortByName(); closeMenus(); }}>
                      בסדר עולה (א-ת)
                    </div>
                    <div style={menuItemStyle} onClick={() => { handleSortByNameDescending(); closeMenus(); }}>
                      בסדר יורד (ת-א)
                    </div>
                    <div style={menuBackStyle} onClick={() => setSortSubMenu(null)}>
                      חזור
                    </div>
                  </div>
                )}
                {/* תת-תפריט תאריך */}
                {sortSubMenu === 'date' && (
                  <div>
                    <div style={menuItemStyle} onClick={() => { handleSortByDate(); closeMenus(); }}>
                      בסדר עולה (מהקדימה)
                    </div>
                    <div style={menuItemStyle} onClick={() => { handleSortByDateDescending(); closeMenus(); }}>
                      בסדר יורד (מהאחרונה)
                    </div>
                    <div style={menuBackStyle} onClick={() => setSortSubMenu(null)}>
                      חזור
                    </div>
                  </div>
                )}
                {/* תת-תפריט סוג ארוחה */}
                {sortSubMenu === 'mealType' && (
                  <div>
                    <div style={menuItemStyle} onClick={() => { handleSortByMealType(); closeMenus(); }}>
                      בסדר עולה (א-ת)
                    </div>
                    <div style={menuItemStyle} onClick={() => { handleSortByMealTypeDescending(); closeMenus(); }}>
                      בסדר יורד (ת-א)
                    </div>
                    <div style={menuBackStyle} onClick={() => setSortSubMenu(null)}>
                      חזור
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* סינון טקסט ו-pageSize */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              marginBottom: '16px',
              gap: '10px'
            }}
          >
            <div
              style={{
                display: 'flex',
                gap: '10px',
                alignItems: 'center',
                justifyContent: 'center',
                width: '100%'
              }}
            >
              <input
                type="number"
                min={1}
                style={{ border: '1px solid #ccc', borderRadius: 4, padding: '4px 8px', width: 80 }}
                value={pageSize}
                onChange={handlePageSizeChange}
                placeholder="Page Size"
              />
              <input
                type="text"
                style={{ border: '1px solid #ccc', borderRadius: 4, padding: '4px 8px', width: 220 }}
                value={searchTitle}
                onChange={e => setSearchTitle(e.target.value)}
                placeholder="חפש לפי כותרת"
              />
              <button
                style={{ borderRadius: 20, background: '#007bff', color: 'white', padding: '6px 18px', border: 'none' }}
                onClick={handleTitleSearch}
              >
                🔍 חפש
              </button>
            </div>
            {/* סינון לפי תאריכים */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '8px',
                marginTop: 4
              }}
            >
              <div>
                <input
                  type="date"
                  style={{ border: '1px solid #ccc', borderRadius: 4, padding: '4px 8px', marginLeft: 8 }}
                  value={fromDate}
                  onChange={e => setFromDate(e.target.value)}
                />
                <button
                  style={{
                    background: '#28a745',
                    color: 'white',
                    border: 'none',
                    borderRadius: 4,
                    padding: '6px 12px',
                    marginLeft: 8
                  }}
                  onClick={handleFromDateSearch}
                >
                  חפש מתאריך
                </button>
              </div>
              <div>
                <input
                  type="date"
                  style={{ border: '1px solid #ccc', borderRadius: 4, padding: '4px 8px', marginLeft: 8 }}
                  value={toDate}
                  onChange={e => setToDate(e.target.value)}
                />
                <button
                  style={{
                    background: '#28a745',
                    color: 'white',
                    border: 'none',
                    borderRadius: 4,
                    padding: '6px 12px',
                    marginLeft: 8
                  }}
                  onClick={handleToDateSearch}
                >
                  חפש עד תאריך
                </button>
              </div>
            </div>
          </div>

          {/* הודעות שגיאה/טעינה */}
          {error && (
            <div
              style={{
                padding: '12px',
                backgroundColor: '#f8d7da',
                color: '#721c24',
                border: '1px solid #f5c6cb',
                borderRadius: '4px',
                marginBottom: '20px'
              }}
            >
              שגיאה: {error}
            </div>
          )}

          {loading ? (
            <div style={{ textAlign: 'center', padding: '40px' }}>
              טוען אירועים...
            </div>
          ) : events.length > 0 ? (
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
                gap: '16px',
                justifyItems: 'center'
              }}
            >
              {events.map((event) => (
                <EventCard
                  key={event.id}
                  event={event}
                  onClick={() => navigate(`/event/${event.id}`)}
                />
              ))}
            </div>
          ) : (
            <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
              לא נמצאו אירועים
            </div>
          )}
        </section>
      </div>
    </main>
  );
};

// עיצוב פריט תפריט
const menuItemStyle: React.CSSProperties = {
  padding: '14px 20px',
  cursor: 'pointer',
  borderBottom: '1px solid #eee',
  fontSize: 16,
  background: 'white'
};
const menuBackStyle: React.CSSProperties = {
  ...menuItemStyle,
  color: '#007bff',
  fontWeight: 'bold',
  borderBottom: 'none'
};

export default UserEventsList;
