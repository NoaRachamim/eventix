import React, { useState, useEffect } from 'react';
import { FaUserPlus, FaCalendarCheck } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import eventService from '../services/eventsService';
// import { fetchPlatformAdoptionRate } from '../services/userActivityService'; // כרגע מושבת

const UserPlusIcon = FaUserPlus as unknown as React.FC<React.SVGProps<SVGSVGElement>>;
const CalendarCheckIcon = FaCalendarCheck as unknown as React.FC<React.SVGProps<SVGSVGElement>>;

const AnalyticsCards = () => {
  const { t } = useTranslation();
  const [newUsers, setNewUsers] = useState(0);
  const [platformData, setPlatformData] = useState({ adoptionRate: 0 });
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [completedCount, setCompletedCount] = useState(0);
  const [loadingCompletedEvents, setLoadingCompletedEvents] = useState(true);

  useEffect(() => {
    const fetchNewUsers = async () => {
      try {
        // const response = await NumCard();
        // if (response.count !== undefined) {
        //   setNewUsers(response.count);
        // }
      } catch (error) {
        setNewUsers(0);
        console.error('Error fetching new users count:', error);
      } finally {
        setLoadingUsers(false);
      }
    };

    const fetchCompletedEvents = async () => {
      try {
        const events = await eventService.getCompletedEvents();
        setCompletedCount(events.length);
      } catch (error) {
        console.error('שגיאה באירועים שהושלמו:', error);
      } finally {
        setLoadingCompletedEvents(false);
      }
    };

    fetchNewUsers();
    fetchCompletedEvents();
  }, []);

  return (
    <div style={{ backgroundColor: '#fff', minHeight: '100vh', padding: '20px' }}>
      {/* כרטיס משתמשים חדשים */}
      <div style={cardStyle}>
        <div style={cardHeaderStyle}>
          <h5 style={cardTitleStyle}>{t('NewUsersCard.title')}</h5>
        </div>
        <div style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <UserPlusIcon style={iconStyle} />
            {loadingUsers ? (
              <div style={spinnerStyle('#045937ff')} />
            ) : (
              <h4 style={numberStyle}>{newUsers}</h4>
            )}
          </div>
          <p style={descriptionStyle}>{t('NewUsersCard.description')}</p>
        </div>
      </div>

      {/* כרטיס אחוז משתמשים במספר אפליקציות */}
      <div style={{ ...cardStyle, marginTop: '20px' }}>
        <div style={cardHeaderStyle}>
          <h5 style={cardTitleStyle}>{t('אחוז משתמשים במספר אפליקציות')}</h5>
        </div>
        <div style={{ padding: '1.5rem' }}>
          <h4 style={numberStyle}>{platformData.adoptionRate}%</h4>
          <p style={descriptionStyle}>{t('אחוז המשתמשים שמשתמשים באפלקציות מרובות')}</p>
        </div>
      </div>

      {/* כרטיס אירועים שהושלמו */}
      <div style={{ ...cardStyle, marginTop: '20px' }}>
        <div style={cardHeaderStyle}>
          <h5 style={cardTitleStyle}>{t("AnalyticsCard.CompletedEventsCard.title")}</h5>
        </div>
        <div style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <CalendarCheckIcon style={{ ...iconStyle, color: '#28a745' }} />
            {loadingCompletedEvents ? (
              <div style={spinnerStyle('#28a745')} />
            ) : (
              <h4 style={numberStyle}>{completedCount}</h4>
            )}
          </div>
          <p style={descriptionStyle}>
  {t("AnalyticsCard.CompletedEventsCard.description")}
</p>
        </div>
      </div>

      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default AnalyticsCards;

// 🎨 סגנונות
const cardStyle = {
  backgroundColor: '#fff',
  border: '1px solid #DEE2E6',
  borderRadius: '0.5rem',
  boxShadow: '0 0.5rem 1rem rgba(0, 0, 0, 0.15)',
  transition: 'transform 0.3s ease, box-shadow 0.3s ease',
  maxWidth: '300px',
  margin: '0 auto',
};

const cardHeaderStyle = {
  backgroundColor: '#F8F9FA',
  borderBottom: '1px solid #DEE2E6',
  borderTopLeftRadius: '0.5rem',
  borderTopRightRadius: '0.5rem',
  padding: '1rem',
};

const cardTitleStyle = {
  margin: 0,
  fontSize: '1.25rem',
  fontWeight: 600,
  color: '#6C757D',
};

const iconStyle = {
  fontSize: '2.5rem',
  color: '#06653fff',
  marginRight: '0.75rem',
};

const numberStyle = {
  margin: 0,
  fontSize: '2rem',
  fontWeight: 600,
  color: '#343A40',
};

const descriptionStyle = {
  margin: 0,
  fontSize: '1rem',
  color: '#495057',
};

const spinnerStyle = (color: string) => ({
  border: `2px solid ${color}`,
  borderRadius: '50%',
  width: '1rem',
  height: '1rem',
  borderTop: '2px solid transparent',
  animation: 'spin 1s linear infinite',
  marginRight: '0.75rem',
});
