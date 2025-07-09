import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { getParticipantsWithDiets, handleJoinEvent } from '../../services/eventsService';
import { getMenuActionsByEventId } from '../../services/menuActionService';
import i18n from '../../i18n/i18n';
import { AssignedMenuItem } from '@eventix/shared';
import { useNavigate, useParams } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';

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

const sectionTitleStyle: React.CSSProperties = {
  fontSize: 26,
  marginTop: 40,
  paddingBottom: 8,
  borderBottom: '4px solid #28a745',
  fontWeight: 'bold',
};

interface TokenPayload {
  eventId: string;
};

interface Participant {
  userId: string;
  name: string;
  dietaryRestrictions: string[] | string;
}
interface RawParticipant {
  userId: string;
  userName: string;
  requirements?: { requirementName: string }[];
}

function MealEventView() {
  
  const { t }: { t: (key: string) => string } = useTranslation();
  const rtlLanguages = ['he', 'ar', 'fa', 'ur'];
  const direction: 'rtl' | 'ltr' = rtlLanguages.includes(i18n.language) ? 'rtl' : 'ltr';

  const { token = '' } = useParams();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [menuItems, setMenuItems] = useState<AssignedMenuItem[]>([]);
  const [eventId, setEventId] = useState<string | null>(null);
  const [participants, setParticipants] = useState<Participant[]>([]);
  const navigate=useNavigate();

  useEffect(() => {
    if (token) {
      try {
        const decoded = jwtDecode<TokenPayload>(token);
        setEventId(decoded.eventId);
        console.log("🎉 eventId מהטוקן:", decoded.eventId);
      } catch (err) {
        console.error("שגיאה בפענוח הטוקן:", err);
        setError("הטוקן שגוי או פגום");
      }
    } else {
      setError("לא נמצא טוקן");
    }
  }, [token]);

  useEffect(() => {
    const fetchMenu = async () => {
      if (!eventId) return;

      setLoading(true);
      setError(null);
      try {
        const response = await getMenuActionsByEventId(eventId);
        console.log("🍽️ Assigned menu items:", response.assignedMenuItems);

        setMenuItems(response.assignedMenuItems || []);
      } catch (err: any) {
        setError(err.message || 'שגיאה בעת טעינת המנות');
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, [eventId]);

  //מגבלות תזונה של המשתתפים
  useEffect(() => {
    const fetchParticipants = async () => {
      if (!eventId) return;

      setLoading(true);
      setError(null);
      try {
        const response = await getParticipantsWithDiets(eventId);
        console.log("👥 Participants with dietary restrictions:", response);
        const rawData = response as unknown as RawParticipant[];

        const mappedParticipants: Participant[] = rawData.map((p) => ({
          userId: p.userId,
          name: p.userName,
          dietaryRestrictions: p.requirements?.map((r) => r.requirementName) || [],
        }));

        setParticipants(mappedParticipants);

      } catch (err: any) {
        setError(err.message || 'שגיאה בעת טעינת המשתתפים');
      } finally {
        setLoading(false);
      }
    };

    fetchParticipants();
  }, [eventId]);

  const handleJoin = async () => {
    setLoading(true);
    setError(null);
    setSuccessMessage(null);
    try {
      // const result = await handleJoinEvent(token);
      // setSuccessMessage(result.message || t('join_success_message') || 'הצטרפת בהצלחה לאירוע!');
      navigate('/event/${eventId}/menu')
    } catch (err: any) {
      // setError(err.message || 'שגיאה בעת ההצטרפות');
      navigate('/MenuDisplay')
    } finally {
      setLoading(false);
    }
  };


  const handleDecline = () => {
    console.log('המשתמש דחה את ההזמנה');
    setError(null);
    setSuccessMessage(null);
    navigate('/events')
  };

  return (
    <div style={{ direction }}>
      <div style={{ maxWidth: 800, margin: '0 auto', padding: 30 }}>
        <h2 style={{ textAlign: 'center' }}>
          {t('event_details') || 'פרטי האירוע המלאים'}
        </h2>

        {error && (
          <div style={{
            backgroundColor: '#f8d7da',
            color: '#721c24',
            padding: 20,
            marginBottom: 20,
            borderRadius: 8,
            textAlign: 'center',
            fontSize: 24,
            fontWeight: 'bold',
          }}>
            {t('error_prefix') || 'שגיאה: '} {error}
          </div>
        )}

        {successMessage && (
          <div style={{
            backgroundColor: '#d4edda',
            color: '#155724',
            padding: 20,
            marginBottom: 20,
            borderRadius: 8,
            textAlign: 'center',
            fontSize: 24,
            fontWeight: 'bold',
          }}>
            {successMessage}
          </div>
        )}

        <h3 style={sectionTitleStyle}>
          {t('meal_menu') || 'תפריט הארוחה'}
        </h3>

        {menuItems.length > 0 && (
          <>
            {Array.from(
              menuItems.reduce((map, item) => {
                const categoryId = item.item.isCategory
                  ? item.item.id
                  : item.item.categoryId;
                if (!categoryId) return map;
                if (!map.has(categoryId)) map.set(categoryId, []);
                map.get(categoryId)!.push(item);
                return map;
              }, new Map<string, AssignedMenuItem[]>())
            ).map(([categoryId, items]) => {
              const category = items.find(i => i.item.isCategory);
              const dishes = items.filter(i => !i.item.isCategory);

              return (
                <div key={categoryId}
                  style={{
                    display: 'flex',
                    alignItems: 'flex-start',
                    marginBottom: 30,
                    gap: 20,
                    flexDirection: direction === 'rtl' ? 'row-reverse' : 'row',
                  }}>
                  <div style={{
                    backgroundColor: '#f0f0f0',
                    padding: '10px 16px',
                    borderRadius: 8,
                    fontWeight: 'bold',
                    minWidth: 120,
                    textAlign: 'center',
                    fontSize: 18,
                  }}>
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

        <h3 style={sectionTitleStyle}>
          {t('participants_diet') || 'מגבלות תזונתיות'}
        </h3>

        {participants.length > 0 ? (
          <>
            {Array.from(
              participants.reduce((map, participant) => {
                const restrictions = Array.isArray(participant.dietaryRestrictions)
                  ? participant.dietaryRestrictions
                  : [participant.dietaryRestrictions || 'ללא'];
                restrictions.forEach((r) => {
                  if (!map.has(r)) map.set(r, []);
                  map.get(r)!.push(participant.name);
                });
                return map;
              }, new Map<string, string[]>())
            ).map(([restriction, names]) => (
              <div
                key={restriction}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  marginBottom: 30,
                  gap: 20,
                  flexDirection: direction === 'rtl' ? 'row-reverse' : 'row',
                }}>
                <div
                  style={{
                    backgroundColor: '#f0f0f0',
                    padding: '10px 16px',
                    borderRadius: 8,
                    fontWeight: 'bold',
                    minWidth: 120,
                    textAlign: 'center',
                    fontSize: 18,
                  }}>
                  {restriction}
                </div>
                <div
                  style={{
                    flexGrow: 1,
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '10px',
                  }}>
                  {names.map((name, i) => (
                    <div
                      key={i}
                      style={{
                        backgroundColor: '#e9ecef',
                        padding: '6px 12px',
                        borderRadius: 6,
                      }}>
                      {name}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </>
        ) : (
          <p style={{ textAlign: 'center', marginTop: 40 }}>
            לא נמצאו משתתפים
          </p>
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
            }}>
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
            }}>
            {t('decline_meal') || 'לא תודה'}
          </button>
        </div>
      </div>
    </div>
  );
}

export default MealEventView;
