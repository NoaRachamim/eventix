import React, { useEffect, useState } from 'react';
import { FaUsers } from 'react-icons/fa';
import { fetchAverageAttendees } from '../services/analyticsService';
import { supabase } from '../services/supabaseClient';
import { useTranslation } from "react-i18next";

const UsersIcon = FaUsers as unknown as React.FC<React.SVGProps<SVGSVGElement>>;

const AverageAttendeesCard = () => {
  const [average, setAverage] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
   const { t }: { t: (key: string) => string } = useTranslation();

  const loadAverage = async () => {
    try {
      setLoading(true);
      const result = await fetchAverageAttendees();
      setAverage(result);
    } catch (error) {
      console.error('Error fetching average attendees:', error);
      setAverage(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAverage(); // טען פעם ראשונה

    // התחברות לערוץ בזמן אמת על טבלת user_event
    const channel = supabase
      .channel('realtime-user_event')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'user_events' },
        (payload) => {
          console.log('🔄 שינוי ב-user_event:', payload);
          loadAverage(); // טען מחדש כל פעם שיש שינוי
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel); // ניקוי בעת השמדה
    };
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
            {t('AverageAttendeesCard.title')}
          </h5>
        </div>
        <div style={{ padding: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
            <UsersIcon style={{ fontSize: '2.5rem', color: '#06653fff', marginRight: '0.75rem' }} />
            {loading ? (
              <div
                className="spinner"
                style={{
                  border: '2px solid #045937ff',
                  borderRadius: '50%',
                  width: '1rem',
                  height: '1rem',
                  borderTop: '2px solid transparent',
                  animation: 'spin 1s linear infinite',
                  marginRight: '0.75rem',
                }}
              />
            ) : (
              <h4 style={{ margin: 0, fontSize: '2rem', fontWeight: 600, color: '#343A40' }}>
                {average}
              </h4>
            )}
          </div>
          <p style={{ margin: 0, fontSize: '1rem', color: '#495057' }}>
            {average !== null ? t('AverageAttendeesCard.description') : t('AverageAttendeesCard.no_data')}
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

export default AverageAttendeesCard;
