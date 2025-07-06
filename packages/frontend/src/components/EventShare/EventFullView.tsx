import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { handleJoinEvent } from '../../services/eventsService';
import { getMenuActionsByEventId } from '../../services/menuActionService';
import i18n from '../../i18n/i18n';
import { AssignedMenuItem } from '@eventix/shared';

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

const DEMO_USER_ID = 'e9449a6d-9af5-4fa0-9166-fc070de2b81c';
const DEMO_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJldmVudElkIjoiZmVkMTM5MzAtZDA3Yy00MmQ3LTgxMzYtMWIzYThmZWQwMmE3IiwiY3JlYXRlZEJ5IjoiMDRmYzE3ODctZTY1Zi00M2ZjLWJlZDktNGM2OTAyZDc2MGJhIiwiYWNjZXNzTGV2ZWwiOiJ2aWV3X29ubHkiLCJpYXQiOjE3NTA3Nzc2NjcsImV4cCI6MTc1MTM5NDU5OX0.SYTnag_nz3q4uCfiIMYK0Di7n252ap0TZpU6ZF5JFcY';

function MealEventView() {
  const { t }: { t: (key: string) => string } = useTranslation();
  const rtlLanguages = ['he', 'ar', 'fa', 'ur'];
  const direction: 'rtl' | 'ltr' = rtlLanguages.includes(i18n.language) ? 'rtl' : 'ltr';
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [menuItems, setMenuItems] = useState<AssignedMenuItem[]>([]);

  const handleJoin = async () => {
    setLoading(true);
    setError(null);
    setSuccessMessage(null);
    try {
      await handleJoinEvent(DEMO_USER_ID, DEMO_TOKEN);
      setSuccessMessage(t('join_success_message') || 'הצטרפת בהצלחה לאירוע!');
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDecline = () => {
    console.log('המשתמש דחה את ההזמנה');
    setError(null);
    setSuccessMessage(null);
  };

  useEffect(() => {
    const fetchMenu = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await getMenuActionsByEventId('fed13930-d07c-42d7-8136-1b3a8fed02a7');
        setMenuItems(response.assignedMenuItems);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, []);

  return (
    <div style={{ direction }}>
      <div style={{ maxWidth: 800, margin: '0 auto', padding: 30 }}>
        <h2 style={{ textAlign: 'center' }}>
          {t('event_details') || 'פרטי האירוע המלאים'}
        </h2>

        {error && (
          <div
            style={{
              backgroundColor: '#f8d7da',
              color: '#721c24',
              padding: 20,
              marginBottom: 20,
              borderRadius: 8,
              textAlign: 'center',
              fontSize: 24,
              fontWeight: 'bold',
            }}
          >
            {t('error_prefix') || 'שגיאה: '} {error}
          </div>
        )}

        {successMessage && (
          <div
            style={{
              backgroundColor: '#d4edda',
              color: '#155724',
              padding: 20,
              marginBottom: 20,
              borderRadius: 8,
              textAlign: 'center',
              fontSize: 24,
              fontWeight: 'bold',
            }}
          >
            {successMessage}
          </div>
        )}

        <h3>{t('meal_menu') || 'תפריט הארוחה'}</h3>

        {menuItems.length > 0 && (
          <>
            {Array.from(
              menuItems.reduce((map, item) => {
                const categoryId = item.item.isCategory
                  ? item.item.id
                  : item.item.categoryId;

                if (!categoryId) return map;

                if (!map.has(categoryId)) {
                  map.set(categoryId, []);
                }

                map.get(categoryId)!.push(item);

                return map;
              }, new Map<string, AssignedMenuItem[]>())
            ).map(([categoryId, items]) => {
              const category = items.find(i => i.item.isCategory);
              const dishes = items.filter(i => !i.item.isCategory);

              return (
                <div
                  key={categoryId}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    marginBottom: 30,
                    gap: 20,
                    flexDirection: direction === 'rtl' ? 'row-reverse' : 'row',
                  }}
                >
                  <div
                    style={{
                      backgroundColor: '#f0f0f0',
                      padding: '10px 16px',
                      borderRadius: 8,
                      fontWeight: 'bold',
                      minWidth: 120,
                      textAlign: 'center',
                      fontSize: 18,
                    }}
                  >
                    {category?.item.name || 'קטגוריה ללא שם'}
                  </div>

                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr>
                        <th style={thStyle}>{t('dish_name') || 'שם מנה'}</th>
                        <th style={thStyle}>{t('dish_brought_by') || 'מי מביא'}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dishes.map((dish, i) => (
                        <tr key={i}>
                          <td style={tdStyle}>{dish.item.name}</td>
                          <td style={tdStyle}>{dish.assignedUser?.name || '—'}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              );
            })}
          </>
        )}

        <div style={{ textAlign: 'center', marginTop: 40 }}>
          <button
            onClick={handleJoin}
            disabled={loading}
            style={{
              backgroundColor: loading ? '#6c757d' : '#28a745',
              color: 'white',
              fontSize: 20,
              padding: '14px 28px',
              border: 'none',
              borderRadius: 8,
              cursor: loading ? 'not-allowed' : 'pointer',
              fontWeight: 'bold',
              margin: 10,
            }}
          >
            {loading
              ? t('joining_loading') || 'מצטרף...'
              : t('join_meal') || 'הצטרף לארוחה זו'}
          </button>
          <button
            onClick={handleDecline}
            disabled={loading}
            style={{
              backgroundColor: '#ccc',
              color: '#333',
              fontSize: 18,
              padding: '12px 24px',
              border: 'none',
              borderRadius: 8,
              cursor: loading ? 'not-allowed' : 'pointer',
              margin: 10,
            }}
          >
            {t('decline_meal') || 'לא תודה'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default MealEventView;

// import React, { useState, useEffect } from 'react';
// import { useTranslation } from 'react-i18next';
// import { handleJoinEvent } from '../../services/eventsService';
// import { fetchAssignedMenuItems } from '../../services/menuActionService';
// import i18n from '../../i18n/i18n';
// import { jwtDecode } from 'jwt-decode';

// const tdStyle: React.CSSProperties = {
//   padding: '10px',
//   borderBottom: '1px solid #eee',
//   textAlign: 'right',
// };

// const thStyle: React.CSSProperties = {
//   padding: '10px',
//   borderBottom: '1px solid #ccc',
//   textAlign: 'right',
// };

// const DEMO_USER_ID = 'e9449a6d-9af5-4fa0-9166-fc070de2b81c';
// const DEMO_TOKEN = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJldmVudElkIjoiZmVkMTM5MzAtZDA3Yy00MmQ3LTgxMzYtMWIzYThmZWQwMmE3IiwiY3JlYXRlZEJ5IjoiMDRmYzE3ODctZTY1Zi00M2ZjLWJlZDktNGM2OTAyZDc2MGJhIiwiYWNjZXNzTGV2ZWwiOiJ2aWV3X29ubHkiLCJpYXQiOjE3NTA3Nzc2NjcsImV4cCI6MTc1MTM5NDU5OX0.SYTnag_nz3q4uCfiIMYK0Di7n252ap0TZpU6ZF5JFcY';


// function MealEventView() {
//   const { t }: { t: (key: string) => string } = useTranslation();
//   const rtlLanguages = ['he', 'ar', 'fa', 'ur'];
//   const direction: 'rtl' | 'ltr' = rtlLanguages.includes(i18n.language) ? 'rtl' : 'ltr';

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState<string | null>(null);
//   const [successMessage, setSuccessMessage] = useState<string | null>(null);
//   const [dishesByCategory, setDishesByCategory] = useState<
//     { category: string; dishes: { name: string; broughtBy?: string }[] }[]
//   >([]);
//   const [eventName, setEventName] = useState<string>('');

//   useEffect(() => {
//     const loadData = async () => {
//       setLoading(true);
//       setError(null);

//       try {
//         // חילוץ eventId מהטוקן
//         const decoded: any = jwtDecode(DEMO_TOKEN);
//         const eventId = decoded.eventId;

//         const response = await fetchAssignedMenuItems(eventId);

//         setEventName(response.eventName || '');

//         // קיבוץ מנות לפי קטגוריה
//         const categoryMap = new Map<
//           string,
//           { name: string; broughtBy?: string }[]
//         >();

//         response.assignedMenuItems.forEach((item) => {
//           if (item.item.isCategory) return; // לא מציג קטגוריות כשורה בטבלה
//           const categoryId = item.item.categoryId || 'ללא קטגוריה';
//           const categoryName = categoryId;

//           // נשתמש בשם הקטגוריה או ID אם לא קיים שם
//           const categoryLabel =
//             response.assignedMenuItems.find(
//               (c) => c.item.isCategory && c.item.id === categoryId
//             )?.item.name || 'ללא קטגוריה';

//           if (!categoryMap.has(categoryLabel)) {
//             categoryMap.set(categoryLabel, []);
//           }

//           categoryMap.get(categoryLabel)?.push({
//             name: item.item.name,
//             broughtBy: item.assignedUser?.name,
//           });
//         });

//         const grouped = Array.from(categoryMap.entries()).map(([category, dishes]) => ({
//           category,
//           dishes,
//         }));

//         setDishesByCategory(grouped);
//       } catch (err: any) {
//         setError(err.message || 'אירעה שגיאה');
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadData();
//   }, []);

//   const handleJoin = async () => {
//     setLoading(true);
//     setError(null);
//     setSuccessMessage(null);
//     try {
//       await handleJoinEvent(DEMO_USER_ID, DEMO_TOKEN);
//       setSuccessMessage(t('join_success_message') || 'הצטרפת בהצלחה לאירוע!');
//     } catch (err: any) {
//       setError(err.message);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleDecline = () => {
//     setError(null);
//     setSuccessMessage(null);
//   };

//   return (
//     <div style={{ direction }}>
//       <div style={{ maxWidth: 800, margin: '0 auto', padding: 30 }}>
//         <h2 style={{ textAlign: 'center' }}>
//           {t('event_details') || 'פרטי האירוע המלאים'} {eventName && `– ${eventName}`}
//         </h2>

//         {error && (
//           <div
//             style={{
//               backgroundColor: '#f8d7da',
//               color: '#721c24',
//               padding: 20,
//               marginBottom: 20,
//               borderRadius: 8,
//               textAlign: 'center',
//               fontSize: 24,
//               fontWeight: 'bold',
//             }}
//           >
//             {t('error_prefix') || 'שגיאה: '} {error}
//           </div>
//         )}

//         {successMessage && (
//           <div
//             style={{
//               backgroundColor: '#d4edda',
//               color: '#155724',
//               padding: 20,
//               marginBottom: 20,
//               borderRadius: 8,
//               textAlign: 'center',
//               fontSize: 24,
//               fontWeight: 'bold',
//             }}
//           >
//             {successMessage}
//           </div>
//         )}

//         {loading && <p style={{ textAlign: 'center' }}>{t('loading') || 'טוען...'}</p>}

//         {!loading && (
//           <>
//             <h3>{t('meal_menu') || 'תפריט הארוחה'}</h3>
//             {dishesByCategory.map((group, idx) => (
//               <div
//                 key={idx}
//                 style={{
//                   display: 'flex',
//                   alignItems: 'flex-start',
//                   marginBottom: 30,
//                   gap: 20,
//                   flexDirection: direction === 'rtl' ? 'row-reverse' : 'row',
//                 }}
//               >
//                 <div
//                   style={{
//                     backgroundColor: '#f0f0f0',
//                     padding: '10px 16px',
//                     borderRadius: 8,
//                     fontWeight: 'bold',
//                     minWidth: 120,
//                     textAlign: 'center',
//                     fontSize: 18,
//                   }}
//                 >
//                   {group.category}
//                 </div>
//                 <table style={{ width: '100%', borderCollapse: 'collapse' }}>
//                   <thead>
//                     <tr>
//                       <th style={thStyle}>{t('dish_name') || 'שם מנה'}</th>
//                       <th style={thStyle}>{t('dish_brought_by') || 'מי מביא'}</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {group.dishes.map((dish, i) => (
//                       <tr key={i}>
//                         <td style={tdStyle}>{dish.name}</td>
//                         <td style={tdStyle}>{dish.broughtBy || '—'}</td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//               </div>
//             ))}
//           </>
//         )}

//         <div style={{ textAlign: 'center', marginTop: 40 }}>
//           <button
//             onClick={handleJoin}
//             disabled={loading}
//             style={{
//               backgroundColor: loading ? '#6c757d' : '#28a745',
//               color: 'white',
//               fontSize: 20,
//               padding: '14px 28px',
//               border: 'none',
//               borderRadius: 8,
//               cursor: loading ? 'not-allowed' : 'pointer',
//               fontWeight: 'bold',
//               margin: 10,
//             }}
//           >
//             {loading
//               ? t('joining_loading') || 'מצטרף...'
//               : t('join_meal') || 'הצטרף לארוחה זו'}
//           </button>
//           <button
//             onClick={handleDecline}
//             disabled={loading}
//             style={{
//               backgroundColor: '#ccc',
//               color: '#333',
//               fontSize: 18,
//               padding: '12px 24px',
//               border: 'none',
//               borderRadius: 8,
//               cursor: loading ? 'not-allowed' : 'pointer',
//               margin: 10,
//             }}
//           >
//             {t('decline_meal') || 'לא תודה'}
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default MealEventView;
