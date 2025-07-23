import { Link } from 'react-router-dom';
import MonthlyActiveUsersByApp from './MonthlyActiveUsersByApp'; // ודא שייבאת את הקומפוננטה
 import MonthlyActiveUsersCard from './MonthlyActiveUsersCard'; // **הוספה: ייבוא MonthlyActiveUsersCard**

const GeneralStatisticsCard = () => (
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

    {/* קריאה לקומפוננטה MonthlyActiveUsersByApp */}
    <div style={{ marginTop: '30px' }}>
      <MonthlyActiveUsersByApp />
    </div>

    {/* **ה: קריאה לקומפוננטהMonthlyActiveUsersCard** */}
    <div style={{ marginTop: '30px' }}>
      <MonthlyActiveUsersCard />
    </div>
  </div>
 

  
);

export default GeneralStatisticsCard;
