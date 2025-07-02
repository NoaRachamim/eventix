import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { handleJoinEvent } from '../services/eventsService';

const tdStyle: React.CSSProperties = {
  padding: '10px',
  borderBottom: '1px solid #eee',
  textAlign: 'right',
};

const thStyle: React.CSSProperties = {
  padding: '10px',
  borderBottom: '1px solid #ccc',
  textAlign: 'right',
};

// ערכים לדוגמה עבור userId ו-token (תחליף אותם בערכים אמיתיים ביישום שלך)
const DEMO_USER_ID = 'e9449a6d-9af5-4fa0-9166-fc070de2b81c';
const DEMO_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJldmVudElkIjoiZmVkMTM5MzAtZDA3Yy00MmQ3LTgxMzYtMWIzYThmZWQwMmE3IiwiY3JlYXRlZEJ5IjoiMDRmYzE3ODctZTY1Zi00M2ZjLWJlZDktNGM2OTAyZDc2MGJhIiwiYWNjZXNzTGV2ZWwiOiJ2aWV3X29ubHkiLCJpYXQiOjE3NTA3Nzc2NjcsImV4cCI6MTc1MTM5NDU5OX0.SYTnag_nz3q4uCfiIMYK0Di7n252ap0TZpU6ZF5JFcY';

function MealEventView() {
  const { t }: { t: (key: string) => string } = useTranslation();

  // מצבי קומפוננטה לטיפול בטעינה, שגיאות והצלחה
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  // דמו של מנות
  const demoDishes = [
    { name: 'סלט חי', broughtBy: 'רות כהן' },
    { name: 'סלט גזר' },
    { name: 'עוגת שוקולד', broughtBy: 'מיכל' },
  ];

  // דמו של משתתפים
  const demoParticipants = [
    { name: 'אסתר בן עזרא', dietary: 'ללא גלוטן' },
    { name: 'אפרת חוגי' },
    { name: 'אתי מנדלבוים', dietary: 'צמחונית' },
  ];

  // ---

  // פונקציה לטיפול בלחיצה על כפתור "הצטרף לארוחה"
  const handleJoin = async () => {
    setLoading(true); // מציג מצב טעינה
    setError(null); // מאפס שגיאות קודמות
    setSuccessMessage(null); // מאפס הודעות הצלחה קודמות

    try {
      // קורא לפונקציית ה-API שהכנו
      const eventData = await handleJoinEvent(DEMO_USER_ID, DEMO_TOKEN);
      setSuccessMessage(t('join_success_message') || `הצטרפת בהצלחה לאירוע:`);
    } catch (err: any) {
      // אם הקריאה נכשלה, תופסים את השגיאה ומציגים אותה
      setError(err.message);
    } finally {
      setLoading(false); // מסיים מצב טעינה
    }
  };

  const handleDecline = () => {
    // כאן תפעיל דחייה או ניווט חזרה
    console.log('המשתמש דחה את ההזמנה');
    // אולי תאפס הודעות שגיאה/הצלחה אם המשתמש משנה את דעתו
    setError(null);
    setSuccessMessage(null);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '30px' }}>
      <h2 style={{ textAlign: 'center' }}>פרטי האירוע המלאים</h2>

      {/* הודעת שגיאה גדולה אם קיימת */}
      {error && (
        <div
          style={{
            backgroundColor: '#f8d7da',
            color: '#721c24',
            padding: '20px',
            marginBottom: '20px',
            borderRadius: '8px',
            textAlign: 'center',
            fontSize: '24px', // גודל טקסט גדול יותר
            fontWeight: 'bold',
          }}
        >
          {t('error_prefix') || 'שגיאה: '} {error}
        </div>
      )}

      {/* הודעת הצלחה אם קיימת */}
      {successMessage && (
        <div
          style={{
            backgroundColor: '#d4edda',
            color: '#155724',
            padding: '20px',
            marginBottom: '20px',
            borderRadius: '8px',
            textAlign: 'center',
            fontSize: '24px', // גודל טקסט גדול יותר
            fontWeight: 'bold',
          }}
        >
          {successMessage}
        </div>
      )}

      {/* טבלת מנות */}
      <h3>{t('meal_menu')}</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '40px' }}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0' }}>
            <th style={thStyle}>{t('dish_name')}</th>
            <th style={thStyle}>{t('dish_brought_by')}</th>
          </tr>
        </thead>
        <tbody>
          {demoDishes.map((dish, index) => (
            <tr key={index}>
              <td style={tdStyle}>{dish.name}</td>
              <td style={tdStyle}>{dish.broughtBy || '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* טבלת משתתפים */}
      <h3>{t('participants_list')}</h3>
      <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '40px' }}>
        <thead>
          <tr style={{ backgroundColor: '#f0f0f0' }}>
            <th style={thStyle}>{t('participant_name')}</th>
            <th style={thStyle}>{t('participant_diet')}</th>
          </tr>
        </thead>
        <tbody>
          {demoParticipants.map((p, index) => (
            <tr key={index}>
              <td style={tdStyle}>{p.name}</td>
              <td style={tdStyle}>{p.dietary || '—'}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* כפתורים להצטרפות או דחייה */}
      <div style={{ textAlign: 'center', marginTop: '40px' }}>
        <button
          onClick={handleJoin}
          disabled={loading} // הכפתור יהיה מושבת בזמן טעינה
          style={{
            backgroundColor: loading ? '#6c757d' : '#28a745', // שינוי צבע בזמן טעינה
            color: 'white',
            fontSize: '20px',
            padding: '14px 28px',
            border: 'none',
            borderRadius: '8px',
            cursor: loading ? 'not-allowed' : 'pointer', // סמן עכבר שונה בזמן טעינה
            fontWeight: 'bold',
            margin: '10px',
          }}
        >
          {loading ? (t('joining_loading') || 'מצטרף...') : (t('join_meal') || 'הצטרף לארוחה זו')}
        </button>

        <button
          onClick={handleDecline}
          disabled={loading} // גם כפתור זה מושבת בזמן טעינה
          style={{
            backgroundColor: '#ccc',
            color: '#333',
            fontSize: '18px',
            padding: '12px 24px',
            border: 'none',
            borderRadius: '8px',
            cursor: loading ? 'not-allowed' : 'pointer',
            margin: '10px',
          }}
          
        >
          {t('decline_meal') || 'לא תודה'}
        </button>
      </div>
    </div>
  );
}

export default MealEventView;