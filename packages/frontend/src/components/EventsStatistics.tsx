import React from 'react';
import { Link } from 'react-router-dom';
import EventsCreatedThisMonth from './EventsCreatedThisMonth';

const EventStatisticsCard = () => (
    <div>
        {/* כפתור לינק */}
        <div style={{
            marginTop: '15px',
        }}>
            <Link
                to="/Analytics"
                style={{
                    display: 'inline-block',
                    padding: '8px 20px',
                    backgroundColor: 'transparent',
                    color: '#2b6a2c',
                    borderRadius: '20px',
                    border: '2px solid #2b6a2c',  // גבול ירוק
                    textDecoration: 'none',
                    fontWeight: 'bold',
                    fontSize: '1em',
                    transition: 'background-color 0.3s, color 0.3s',
                }}
                onMouseOver={(e) => {
                    e.currentTarget.style.backgroundColor = '#2b6a2c';  // ירוק
                    e.currentTarget.style.color = '#fff';  // לבן
                }}
                onMouseOut={(e) => {
                    e.currentTarget.style.backgroundColor = 'transparent';  // שקוף
                    e.currentTarget.style.color = '#2b6a2c';  // ירוק
                }}
                onClick={(e) => {
                    e.currentTarget.style.backgroundColor = '#fff';  // לבן בעת לחיצה
                    e.currentTarget.style.color = '#2b6a2c';  // ירוק
                }}
            >
                Go to Analytics
            </Link>
        </div>

        {/* קריאה לקומפוננטה EventsCreatedThisMonth */}
        <div>
            <EventsCreatedThisMonth />
        </div>
    </div>

);

export default EventStatisticsCard;
