//App.tsx
/* import { CssBaseline } from '@mui/material';
import { enUS, heIL } from '@mui/material/locale';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { createContext, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';
import Analytics from './components/Analytics';
import EventDetails from './components/EventDetails';
import EventShareRouter from './components/EventShare/EventShareRouter';
import EventsList from './components/EventsList';
import Login from './components/Login';
import LoginPage from './components/LoginPage';
// 🧩 Context לשיתוף WebSocket

import Decision from './components/Decision';


import ProfileSettings from './components/Shabatix/ProfileSetting';
// :jigsaw: Context לשיתוף WebSocket
import AppHome from './components/HomePage';
import MenuDisplay from './components/MenuDisplay';
import NavBar from './components/NavBar';
import SignupForm from './components/Signup/SignupForm';
import ShareRemindersScreen from './components/ShareRemindersScreen';
import ShareLocationSecond from './components/Shabatix/ShareLocationSecond';
import ShareLocationFirst from './components/Shabatix/ShareLocationFirst';
import ShabbatMainScreen from './components/Shabatix/ShabbatMainScreen';

// Context
import EventStatisticsCard from './components/EventsStatistics';
import GeneralStatisticsCard from './components/GeneralStatistics';
import MealsStatisticsCard from './components/MealsStatistics';
import MonthlyActiveUsersByApp from './components/MonthlyActiveUsersByApp';
 
import ShabbatStatisticsCard from './components/ShabbatStatistics';
// i18n Configuration
// :jigsaw: Context לשיתוף WebSocket
export const SocketContext = createContext<WebSocket | null>(null);
function App() {
  const { i18n } = useTranslation();
  const [socket, setSocket] = useState<WebSocket | null>(null);  // יצירת theme לפי שפה
  // יוצרים את ה-theme דינמית לפי השפה הנוכחית
  const theme = useMemo(() => {
    const direction = i18n.language === 'he' ? 'rtl' : 'ltr';
    const locale = i18n.language === 'he' ? heIL : enUS;
    return createTheme(
      {
        direction,
      }, locale);
  }, [i18n.language]);
  useEffect(() => {
    const dir = i18n.language === 'he' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);
  // יצירת חיבור ל־WebSocket
  useEffect(() => {
    const ws = new WebSocket('ws://localhost:8080');
    ws.onopen = () => {
      console.log(':white_check_mark: התחברנו ל־WebSocket');
      ws.send('שלום מהקליינט :tada:');
      setSocket(ws);
    };
    ws.onmessage = (event) => {
      console.log(':incoming_envelope: הודעה מהשרת:', event.data);
    };
    ws.onclose = () => {
      console.log(':lock: נותק מהשרת');
      setSocket(null);
    };
    ws.onerror = (error) => {
      console.error(':exclamation: שגיאת WebSocket:', error);
      setSocket(null);
    };
    return () => ws.close();
  }, []);
  return (
    <SocketContext.Provider value={socket}>
      <div className="App" dir={i18n.language === 'he' ? 'rtl' : 'ltr'}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <Router>
            <NavBar />
            <Routes>
              <Route path="/" element={<Login />} />
              <Route path="/login" element={<Login />} />
              <Route path="/login_page" element={<LoginPage />} />
              <Route path="/register" element={<SignupForm />} />
              <Route path="/AppHome" element={<AppHome />} />
              <Route path="/share/:token" element={<EventShareRouter />} />
              <Route path="/event/:id" element={<EventDetails />} />
              <Route path="/event/:eventId/menu" element={<MenuDisplay />} />
              <Route path="/menu/:eventId" element={<MenuDisplay />} />
              <Route path="/events" element={<EventsList />} />
              <Route path="/menu/:eventId/" element={<MenuDisplay />} />
              <Route path="/ShareLocationFriends" element={<ShareLocationSecond />} />
              <Route path="shabbat-profile/shareLocation" element={<ShareLocationFirst />} />
              <Route path="/shabbat" element={<ShabbatMainScreen />} />

              <Route path="/desicion" element={<Decision />} />
              


              <Route path="/shabbat-profile" element={<ProfileSettings />} />
              <Route path='/shareRemindersScreen/:familyId' element={<ShareRemindersScreen />} />
              <Route path="*" element={<div>404 Not Found</div>} />
              <Route path="/shabbat" element={<ShabbatMainScreen />} />
              <Route path="/events" element={
                <ThemeProvider theme={theme}>
                  <CssBaseline />
                  <EventsList />
                </ThemeProvider>
              } />
              <Route path="/Analytics" element={<Analytics />} />
              <Route path='/bar' element={<MonthlyActiveUsersByApp />} />
              <Route path="*" element={<div>404 Not Found</div>} />
              <Route path="/general-statistics" element={<GeneralStatisticsCard />} />
              <Route path="/events-statistics" element={<EventStatisticsCard />} />
              <Route path="/shabbat-statistics" element={<ShabbatStatisticsCard />} />
              <Route path="/meals-statistics" element={<MealsStatisticsCard />} />
            </Routes>
          </Router>
          <ToastContainer position="top-center" autoClose={3000} aria-label="Toast notifications container" />
        </ThemeProvider>
      </div>
    </SocketContext.Provider>
  );
}
export default App; */



import './App.css';
import { CssBaseline } from '@mui/material';
import { enUS, heIL } from '@mui/material/locale';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { createContext, useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom'; // ניתן להשאיר את זה כאן או להסיר את הכפילות
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './App.css';

// ייבוא קומפוננטות - מסודר לפי אלפביתי
import AcquisitionChart from './components/AcquisitionChart';
import Analytics from './components/Analytics';
import EventDetails from './components/EventDetails';
import EventShareRouter from './components/EventShare/EventShareRouter';
import EventsList from './components/EventsList';
import EventStatisticsCard from './components/EventsStatistics';
import GeneralStatisticsCard from './components/GeneralStatistics';
import AppHome from './components/HomePage'; // שם הקובץ: HomePage.tsx
import Login from './components/Login';
import LoginPage from './components/LoginPage';
import MealsStatisticsCard from './components/MealsStatistics';
import MenuDisplay from './components/MenuDisplay';
import MonthlyActiveUsersByApp from './components/MonthlyActiveUsersByApp'; // ייבוא זה נחוץ
import NavBar from './components/NavBar';
import ProfileSettings from './components/Shabatix/ProfileSetting';
import ShabbatMainScreen from './components/Shabatix/ShabbatMainScreen';
import ShareLocationFirst from './components/Shabatix/ShareLocationFirst';
import ShareLocationSecond from './components/Shabatix/ShareLocationSecond';
import ShabbatStatisticsCard from './components/ShabbatStatistics';
import ShareRemindersScreen from './components/ShareRemindersScreen';
import SignupForm from './components/Signup/SignupForm';
import JoinAccountPage from './components/Shabatix/JoinAccount';

// Context לשיתוף WebSocket
export const SocketContext = createContext<WebSocket | null>(null);

function App() {
  const { t } = useTranslation();
  const { i18n } = useTranslation();
  const [socket, setSocket] = useState<WebSocket | null>(null);

  // יצירת theme לפי שפה
  const theme = useMemo(() => {
    const direction = i18n.language === 'he' ? 'rtl' : 'ltr';
    const locale = i18n.language === 'he' ? heIL : enUS;
    return createTheme(
      {
        direction,
      }, locale);
  }, [i18n.language]);

  useEffect(() => {
    const dir = i18n.language === 'he' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  // **חיבור ל־WebSocket - הסר/י את בלוק הקוד הזה אם אינך משתמש/ת ב-WebSockets**
  // **זה הקוד שגורם לשגיאת "WebSocket connection to 'ws://localhost:8080/' failed"**
  useEffect(() => {
    // const ws = new WebSocket('ws://localhost:8080');
    // const wsProtocol = window.location.protocol === "https:" ? "wss://" : "ws://";
    // const wsPort = window.location.host === "localhost" ? "8080" : "10000";
    // const ws = new WebSocket(`${wsProtocol}${window.location.host}:${wsPort}`);

    // const wsProtocol = window.location.protocol === "https:" ? "wss://" : "ws://";
    // const wsHost = window.location.hostname === "localhost"
    //   ? "localhost"
    //   : "eventix-backend-hiii.onrender.com"; // כתובת השרת ב־Render
    // const wsPort = window.location.hostname === "localhost" ? "8080" : "10000"; // הפורט הוא 10000 בפרודקשן
    // const ws = new WebSocket(`${wsProtocol}${wsHost}:${wsPort}`);

    // const wsProtocol = window.location.protocol === "https:" ? "wss://" : "ws://";
    // const wsHost = window.location.host;  // זה כבר מכסה את הדומיין והפורט
    // const ws = new WebSocket(`${wsProtocol}${wsHost}`);

    // const wsProtocol = window.location.protocol === "https:" ? "wss://" : "ws://";
    // const wsHost = window.location.host === "localhost"
    //   ? "localhost"
    //   : "eventix-backend-hiii.onrender.com"; // כתובת השרת ב־Render
    // const ws = new WebSocket(`${wsProtocol}${wsHost}`);

    // const wsProtocol = window.location.protocol === "https:" ? "wss://" : "ws://";
    // const wsHost = `${wsProtocol}${process.env.REACT_APP_BACKEND_WS_URL}` || `${wsProtocol}${window.location.host}`;
    // console.log("wsHost: ", wsHost);
    // const ws = new WebSocket(wsHost);
    const ws = new WebSocket('ws://localhost:8080');

    ws.onopen = () => {
      console.log('✅ התחברנו ל־WebSocket');
      ws.send('שלום מהקליינט 🎉');
      setSocket(ws);
    };
    ws.onmessage = (event) => {
      console.log(':incoming_envelope: הודעה מהשרת:', event.data);
    };
    ws.onclose = () => {
      console.log('🔒 נותק מהשרת');
      setSocket(null);
    };
    ws.onerror = (error) => {
      console.error('❗ שגיאת WebSocket:', error);
      setSocket(null);
    };
    return () => ws.close();
  }, []);

  return (
    <SocketContext.Provider value={socket}>
      <div className="App" dir={i18n.language === 'he' ? 'rtl' : 'ltr'}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <Router>
            <NavBar />
            <Routes>
              {/* ראוטים ראשיים */}
              <Route path="/" element={<Login />} />
              <Route path="/login" element={<Login />} /> {/* כפילות עם "/" אם רוצים דף נפרד ללוגין */}
              <Route path="/login_page" element={<LoginPage />} />
              <Route path="/register" element={<SignupForm />} />
              <Route path="/AppHome" element={<AppHome />} /> {/* דף הבית הראשי */}

              {/* ראוטים של אירועים */}
              <Route path="/share/:token" element={<EventShareRouter />} />
              <Route path="/event/:id" element={<EventDetails />} />
              <Route path="/event/:eventId/menu" element={<MenuDisplay />} />
              <Route path="/menu/:eventId" element={<MenuDisplay />} /> {/* כפילות, ניתן להסיר אחד */}
              {/* <Route path="/menu/:eventId/" element={<MenuDisplay />} /> */} {/* כפילות נוספת, ניתן להסיר */}


              {/* ראוטים של שבתון / מיקומים */}
              <Route path="/ShareLocationFriends" element={<ShareLocationSecond />} />
              <Route path="/shareLocation" element={<ShareLocationFirst />} />
              <Route path="/shabbat" element={<ShabbatMainScreen />} />
              <Route path="/shabbat-profile" element={<ProfileSettings />} />
              <Route path="shabbat-profile/shareLocation" element={<ShareLocationFirst />} />
              <Route path="/invite/:accountId" element={<JoinAccountPage />} />
              <Route path='/shareRemindersScreen/:familyId' element={<ShareRemindersScreen />} />

              {/* ראוטים של אנליטיקס וסטטיסטיקות */}
              <Route path="/Analytics" element={<Analytics />} /> {/* דף אנליטיקס כללי */}
              <Route path='/bar' element={<MonthlyActiveUsersByApp />} /> {/* נתיב בדיקה ל-MAU By App */}
              <Route path="/general-statistics" element={<GeneralStatisticsCard />} />
              <Route path="/events-statistics" element={<EventStatisticsCard />} />
              <Route path="/shabbat-statistics" element={<ShabbatStatisticsCard />} />
              <Route path="/meals-statistics" element={<MealsStatisticsCard />} />
              <Route path="/graph" element={<AcquisitionChart />} /> {/* נתיב לגרף רכישה */}

              {/* **הוספה: ראוט עבור MonthlyActiveUsersCard אם הוא דף נפרד** */}
              {/* <Route path="/monthly-active-users-card" element={<MonthlyActiveUsersCard />} /> */}

              {/* ראוטים נוספים */}
              <Route path="/events" element={<EventsList />} />


              {/* **חובה: ראוט 404 - חייב להיות האחרון ברשימה** */}
              <Route path="*" element={<div>404 Not Found</div>} />
            </Routes>
          </Router>
          <ToastContainer position="top-center" autoClose={3000} aria-label="Toast notifications container" />
        </ThemeProvider>
      </div>
    </SocketContext.Provider>
  );
}
export default App;
