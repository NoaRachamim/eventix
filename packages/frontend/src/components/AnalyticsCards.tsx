import React, { useState, useEffect } from 'react';
import { FaPercent } from 'react-icons/fa';
import { FaUserPlus } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import { fetchPlatformAdoptionRate } from '../services/userActivityService';
// import { NumCard } from "../services/usersService";

const UserPlusIcon = FaUserPlus as unknown as React.FC<React.SVGProps<SVGSVGElement>>;

const AnalyticsCards = () => {
  const [newUsers, setNewUsers] = useState(0);
  const [platformData, setPlatformData] = useState({ adoptionRate: 0 });
  const [loading, setLoading] = useState(true);
  const { t }: { t: (key: string) => string } = useTranslation();
  


    

  useEffect(() => {
    const fetchNewUsers = async () => {
      try {
        // const response = await NumCard();
        // if (response.count !== undefined) {
        //   setNewUsers(response.count);
        // }
      } catch (error) {
        setNewUsers(0);
        console.error("Error fetching new users count:", error);
      } finally {
        setLoading(false);
      }
    };

    const fetchAdoptionRate = async () => {
      try {
        const response = await fetchPlatformAdoptionRate();
        if (response) {
          setPlatformData({
            adoptionRate: response.adoptionRate || 0,
          });
        }
      } catch (error) {
        console.error("Error fetching platform adoption rate:", error);
      }
    };

    fetchNewUsers();
    fetchAdoptionRate();
  }, []);

  return (
    <div style={{ backgroundColor: '#fff', minHeight: '100vh', padding: '20px' }}>
      
      <div
        style={{
          backgroundColor: '#fff',
          border: '1px solid #DEE2E6',
          borderRadius: '0.5rem',
          boxShadow: '0 0.5rem 1rem rgba(0, 0, 0, 0.15)',
          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          maxWidth: '300px',
          margin: '0 auto',
        }}
      >
        <div
          style={{
            backgroundColor: '#F8F9FA',
            borderBottom: '1px solid #DEE2E6',
            borderTopLeftRadius: '0.5rem',
            borderTopRightRadius: '0.5rem',
            padding: '1rem',
          }}
        >
          <h5 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 600, color: '#6C757D' }}>
            {t('NewUsersCard.title')}
          </h5>
        </div>
        <div style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <UserPlusIcon style={{ fontSize: '2.5rem', color: '#06653fff', marginRight: '0.75rem' }} />
            {loading ? (
              <div className="spinner" style={{ border: '2px solid #045937ff', borderRadius: '50%', width: '1rem',
              height: '1rem', borderTop: '2px solid transparent', animation: 'spin 1s linear infinite', marginRight: '0.75rem' }} />
            ) : (
              <h4 style={{ margin: 0, fontSize: '2rem', fontWeight: 600, color: '#343A40' }}>
                {newUsers}
              </h4>
            )}
          </div>
          <p style={{ margin: 0, fontSize: '1rem', color: '#495057' }}>
            {t('NewUsersCard.description')}
          </p>
        </div>
      </div>

      {/* קומפוננטה חדשה עבור נתוני adoption rate */}
      <div
        style={{
          backgroundColor: '#fff',
          border: '1px solid #DEE2E6',
          borderRadius: '0.5rem',
          boxShadow: '0 0.5rem 1rem rgba(0, 0, 0, 0.15)',
          transition: 'transform 0.3s ease, box-shadow 0.3s ease',
          maxWidth: '300px',
          margin: '20px auto',
        }}
      >
        <div
          style={{
            backgroundColor: '#F8F9FA',
            borderBottom: '1px solid #DEE2E6',
            borderTopLeftRadius: '0.5rem',
            borderTopRightRadius: '0.5rem',
            padding: '1rem',
          }}
        >
          <h5 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 600, color: '#6C757D' }}>
            {t("אחוז משתמשים במספר אפליקציות")}
          </h5>
        </div>
        <div style={{ padding: '1.5rem' }}>
          <h4 style={{ margin: 0, fontSize: '2rem', fontWeight: 600, color: '#343A40' }}>
            {}
            {platformData.adoptionRate}%
          </h4>
          <p style={{ margin: 0, fontSize: '1rem', color: '#495057' }}>
            {t("אחוז המשתמשים שמשתמשים באפלקציות מרובות")}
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
