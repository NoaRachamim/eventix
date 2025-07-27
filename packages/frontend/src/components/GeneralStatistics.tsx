import { Link } from 'react-router-dom';
import AcquisitionChart from './AcquisitionChart';
import AnalyticsCards from './AnalyticsCards';
import MonthlyActiveUsersByApp from './MonthlyActiveUsersByApp';
import MonthlyActiveUsersCard from './MonthlyActiveUsersCard';
import PlatformAdoptionRateCard from './platformAdoptionRateCard'; // ייבוא הקומפוננטה

const GeneralStatisticsCard = () => (
  <div style={{ padding: '20px' }}>
    {/* :radio_button: כפתור לינק */}
    <div style={{ marginBottom: '15px' }}>
      <Link
        to="/Analytics"
        style={{
          display: 'inline-block',
          padding: '8px 20px',
          backgroundColor: 'transparent',
          color: '#2B6A2C',
          borderRadius: '20px',
          border: '2px solid #2B6A2C',
          textDecoration: 'none',
          fontWeight: 'bold',
          fontSize: '1em',
          transition: 'background-color 0.3s, color 0.3s',
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.backgroundColor = '#2B6A2C';
          e.currentTarget.style.color = '#fff';
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.backgroundColor = 'transparent';
          e.currentTarget.style.color = '#2B6A2C';
        }}
        onClick={(e) => {
          e.currentTarget.style.backgroundColor = '#fff';
          e.currentTarget.style.color = '#2B6A2C';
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
        marginTop: '20px', // עדכון ל-marginTop חיובי
      }}
    >
      <AnalyticsCards />
      <MonthlyActiveUsersCard />
      <PlatformAdoptionRateCard /> {/* הוספת הקומפוננטה כאן */}
    </div>
    {/* אזור הגרפים */}
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '30px',
        justifyItems:'center',
        marginTop: '100px', // עדכון ל-marginTop חיובי
      }}
    >
      <MonthlyActiveUsersByApp />
      <AcquisitionChart />
    </div>
  </div>
);

export default GeneralStatisticsCard;
