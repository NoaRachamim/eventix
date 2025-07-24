import { Link } from 'react-router-dom';
import AcquisitionChart from './AcquisitionChart';
 import AnalyticsCards from './AnalyticsCards';
import MonthlyActiveUsersByApp from './MonthlyActiveUsersByApp'; // ודא שייבאת את הקומפוננטה
import MonthlyActiveUsersCard from './MonthlyActiveUsersCard'; // **הוספה: ייבוא MonthlyActiveUsersCard**

 const GeneralStatisticsCard = () => (
  <div className="p-4">
    {/* כפתור לינק */}
    <div style={{ marginTop: '15px' }}>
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

    {/* כרטיסים - אנליטיקות */}
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: '20px',
        marginTop: '-200px',
      }}
    >
      {/* כאן להכניס את הקומפוננטות של הכרטיסים */}
      {/* <YourCardComponent /> */}
      <AnalyticsCards />
    </div>

    {/* גרפים - אנליטיקות */}
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        gap: '30px',
        marginTop: '-70px',
      }}
    >
      {/* כאן להכניס את הקומפוננטות של הגרפים */}
      {/* <YourGraphComponent /> */}
      <MonthlyActiveUsersByApp />


      <AcquisitionChart />
 
      
      {/* <AnotherGraphComponent /> */}
    </div>

    {/* **ה: קריאה לקומפוננטהMonthlyActiveUsersCard** */}
    <div style={{ marginTop: '30px' }}>
      <MonthlyActiveUsersCard />
    </div>
  </div>
 

  
);

export default GeneralStatisticsCard;