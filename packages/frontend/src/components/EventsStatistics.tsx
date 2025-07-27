import React from 'react';
import { Link } from 'react-router-dom';
import EventsCreatedThisMonth from './EventsCreatedThisMonth';
import CompletedEventsCard from './CompletedEventsSummary';
import UserCreateEventCard from './UserCreateEventCard';
import AverageAttendeesCard from './AverageAttendees';

// 👉 אם יש לך כרטיס לדוגמה



const EventStatisticsCard = () => (
    <div style={{ padding: '20px' }}>
        {/* 🔘 כפתור לינק */}
        <div style={{ marginBottom: '1px' }}>
            <Link
                to="/Analytics"
                style={{
                    display: 'inline-block',
                    padding: '8px 20px',
                    backgroundColor: 'transparent',
                    color: '#2b6a2c',
                    borderRadius: '20px',
                    border: '2px solid #2b6a2c',
                    textDecoration: 'none',
                    fontWeight: 'bold',
                    fontSize: '1em',
                    transition: 'background-color 0.3s, color 0.3s',
                }}
                onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = '#2b6a2c';
                    e.currentTarget.style.color = '#fff';
                }}
                onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';
                    e.currentTarget.style.color = '#2b6a2c';
                }}
                onClick={(e) => {
                    e.currentTarget.style.backgroundColor = '#fff';
                    e.currentTarget.style.color = '#2b6a2c';
                }}
            >
                Go to Analytics
            </Link>
        </div>

        {/* אזור הכרטיסים */}
        <div
            style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: '20px',
                marginBottom: '40px',
            }}
        >
        {/* כל אחת תכניס את הכרטיס שלה כאן */}
            <CompletedEventsCard />
            <EventsCreatedThisMonth />
            <UserCreateEventCard />
        </div>

        {/* אזור הגרפים */}
        <div
            style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                gap: '30px',
                justifyItems: 'center',
            }}
        >
            {/* כל אחת תכניס את הגרף שלה כאן */}

        </div>
    </div>
);

export default EventStatisticsCard;
