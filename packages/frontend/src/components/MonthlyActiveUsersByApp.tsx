import { useEffect, useState } from 'react';
import Modal from 'react-modal';
import { toast } from 'react-toastify';
import { Bar, BarChart, CartesianGrid, Cell, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { fetchMonthlyActiveUsersByApp } from '../services/userActivityService';

type ActiveUsers = {
  [appName: string]: number; // מייצג אפליקציה עם מספר המשתמשים הפעילים בה
}

const MonthlyActiveUsersByApp = () => {
  const [activeUsers, setActiveUsers] = useState<ActiveUsers>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false); // מצב לפתיחת המודאל

  // פונקציה לשליפת נתוני המשתמשים הפעילים
  const fetchMonthlyActiveUsers = async () => {
    setLoading(true);
    setError(null); // ננקה שגיאות קודם

    try {
      // const response = await fetch('http://localhost:3001/api/user-activity/monthly-active-users-by-app');
      const response = await fetchMonthlyActiveUsersByApp();
      console.log("API Response:", response);
      if (!response) {
        throw new Error('No response from API');
      }
      setActiveUsers(response);
      setIsModalOpen(true); // פותחים את המודאל אחרי שליפה מוצלחת
    } catch (error: any) {
      setError(error.message);
      toast.error('Failed to fetch data: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  // קריאה ל-API בזמן טעינת הקומפוננטה
  useEffect(() => {
    // לא מבצעים שום פעולה עם טעינה של הקומפוננטה
  }, []);

  // אם יש טעינה
  if (loading) return <div>Loading...</div>;

  // אם יש שגיאה
  if (error) return <div>Error: {error}</div>;

  // אם יש נתונים, הצג את הגרף
  const dataForChart = Object.keys(activeUsers).map((app) => ({
    app_name: app,
    active_users: activeUsers[app],
  }));

  // פונקציה ליצירת צבעים דינמיים לכל עמודה
  const getColor = (index: number) => {
    const colors = [
      '#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#d0ed57', '#ff00ff', '#00bcd4', '#ff5722', '#4caf50', '#9c27b0'
    ];
    return colors[index % colors.length]; // אם יש יותר עמודות מאשר צבעים, היא תחזור על הצבעים
  };

  // מגדיר צבעים לאפליקציות
  // const colorMap: Record<string, string> = {
  //   Shabbat: '#FF5733',
  //   Event: '#33FF57',
  //   MealTrain: '#3357FF',
  // };
  const colorMap: { [key: string]: string } = {
    Shabbat: '#FF5733',
    Event: '#33FF57',
    MealTrain: '#3357FF',
  };
  // const getColor = (appName: keyof typeof colorMap) => {
  //   // אם אין צבע מוכל עבור אפליקציה, מחזיר צבע ברירת מחדל
  //   return colorMap[appName] || '#FFD700'; // ברירת מחדל לצהוב
  // };
  return (
    <div>
      {/* כפתור לרענן את הנתונים */}
      {/* <button onClick={fetchMonthlyActiveUsers} disabled={loading}>
        {loading ? 'Loading...' : 'Fetch Data'}
      </button> */}
      <button
        onClick={fetchMonthlyActiveUsers}
        disabled={loading}
        style={{
          padding: '15px 30px',
          fontSize: '16px',
          background: 'linear-gradient(45deg, #ff6b6b, #f7caa8)', // גרדיאנט צבעים מגניב
          border: 'none',
          borderRadius: '50px', // עיגול פינות
          color: 'white',
          cursor: 'pointer',
          fontWeight: 'bold',
          transition: 'all 0.3s ease', // אנימציה נעימה
          boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)', // הצללה רכה
        }}
        onMouseEnter={(e) => {
          const target = e.target as HTMLButtonElement; // הגדרת טיפוס הכפתור
          target.style.transform = 'scale(1.05)';
          target.style.boxShadow = '0 6px 18px rgba(0, 0, 0, 0.2)';
        }}
        onMouseLeave={(e) => {
          const target = e.target as HTMLButtonElement; // הגדרת טיפוס הכפתור
          target.style.transform = 'scale(1)';
          target.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.1)';
        }}
      >
        {loading ? 'Loading...' : 'Fetch Data'}
      </button>

      {/* חלונית מודאל */}
      <Modal
        isOpen={isModalOpen} // אם המודאל פתוח או לא
        onRequestClose={() => setIsModalOpen(false)} // סגירת המודאל בלחיצה על ה-X
        contentLabel="Monthly Active Users Chart"
        ariaHideApp={false} // שים לב שבחלק מהמקרים יש צורך בזה (מודאלים של react-modal)
        style={{
          overlay: {
            backgroundColor: 'rgba(0, 0, 0, 0.75)',
          },
          content: {
            backgroundColor: 'white',
            padding: '20px',
            borderRadius: '10px',
            width: '80%',
            maxWidth: '600px',
            margin: 'auto',
            position: 'relative', // הגדרת מיקום כדי לאפשר כפתור סגירה
          },
        }}
      >
        {/* כפתור סגירה */}
        <button
          style={{
            position: 'absolute',
            top: '10px',
            right: '10px',
            border: 'none',
            background: 'transparent',
            fontSize: '20px',
            cursor: 'pointer',
          }}
          onClick={() => setIsModalOpen(false)}
        >
          X
        </button>

        {/* הצגת הנתונים בגרף */}
        {/* {dataForChart.length > 0 && (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={dataForChart}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="app_name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="active_users">
                {dataForChart.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={getColor(index)} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )} */}
        <div style={{ textAlign: 'center', padding: '20px', backgroundColor: '#f9f9f9', borderRadius: '8px' }}>
          <h2 style={{ fontSize: '24px', marginBottom: '20px', color: '#333', fontWeight: 'bold' }}>
            מספר המשתמשים הפעילים החודש לכל אפליקציה
          </h2>

          {dataForChart.length > 0 && (
            <ResponsiveContainer width="100%" height={400}>
              <BarChart data={dataForChart} margin={{ top: 50, right: 30, left: 20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="app_name" angle={-30} textAnchor="end" style={{ fontSize: '14px', fontWeight: 'bold', fill: '#888' }} />
                <YAxis style={{ fontSize: '14px', fontWeight: 'bold', fill: '#888' }} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#fff', border: '1px solid #ccc', borderRadius: '8px' }}
                  labelStyle={{ fontWeight: 'bold' }}
                  itemStyle={{ color: '#000', fontSize: '14px' }}
                />
                <Legend
                  iconType="circle"
                  iconSize={10}
                  layout="horizontal"
                  verticalAlign="top"
                  align="center"
                  wrapperStyle={{ paddingTop: '10px', fontSize: '12px' }}
                  // formatter={(value) => value}
                  formatter={(value) => {
                    return (
                      <span style={{ color: colorMap[value] }}>
                        {value}
                      </span>
                    );
                  }}
                />
                <Bar dataKey="active_users" animationDuration={1500} animationEasing="ease-in-out">
                  {dataForChart.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={getColor(index)} />
                  ))}
                </Bar>
                {/* {dataForChart.map((entry, index) => (
                  <Bar
                    key={`bar-${index}`}
                    dataKey="active_users"  // מייצג את המשתמשים הפעילים עבור כל אפליקציה
                    name={entry.app_name}  // מציג את שם האפליקציה ב־Legend
                    animationDuration={1500}
                    animationEasing="ease-in-out"
                    fill={getColor(index)} // צבע ייחודי לכל אפליקציה
                  />
                ))} */}
                {/* שורה של ברים
                {dataForChart.map((entry, index) => {
                  const color = getColor(index);  // כאן אתה מקבל צבע שונה לכל אפליקציה
                  return (
                    <Bar key={`bar-${index}`} dataKey="active_users" name={entry.app_name} animationDuration={1500} animationEasing="ease-in-out">
                      <Cell key={`cell-${index}`} fill={color} />
                    </Bar>
                  );
                })} */}
                {/* יצירת Bar נפרד לכל אפליקציה
                {dataForChart.map((entry, index) => {
                  const color = getColor(index);  // קבל צבע יחודי לכל אפליקציה
                  return (
                    <Bar key={`bar-${index}`} dataKey="active_users" name={entry.app_name} animationDuration={1500} animationEasing="ease-in-out">
                      <Cell key={`cell-${index}`} fill={color} />
                    </Bar>
                  );
                })} */}
                {/* מוצגים ברים נפרדים לכל אפליקציה
                {dataForChart.map((entry, index) => (
                  <Bar key={`bar-${index}`} dataKey="active_users" name={entry.app_name} animationDuration={1500} animationEasing="ease-in-out">
                    <Cell key={`cell-${index}`} fill={getColor(index)} />
                  </Bar>
                ))} */}
                {/* ה־Bar הוספתי אותו בלי להשתמש ב־map בחוץ */}
                {/* <Bar dataKey="active_users" name="Active Users" animationDuration={1500} animationEasing="ease-in-out">
                  {dataForChart.map((entry, index) => (
                    <Cell key={`cell-${entry.app_name}`} fill={getColor(entry.app_name)} />
                  ))}
                </Bar> */}
                {/* <Bar dataKey="active_users" animationDuration={1500} animationEasing="ease-in-out">
                  {dataForChart.map((entry, index) => {
                    const appName: keyof typeof colorMap = entry.app_name;  // app_name מתוך הנתונים
                    return <Cell key={`cell-${index}`} fill={getColor(appName)} />;
                  })}
                </Bar> */}
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </Modal>
    </div>
  );
};

export default MonthlyActiveUsersByApp;
