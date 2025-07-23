// import { CssBaseline } from '@mui/material';
// import { enUS, heIL } from '@mui/material/locale';
// import { createTheme, ThemeProvider } from '@mui/material/styles';
// import { createContext, useEffect, useMemo, useRef, useState } from 'react';
// import { useTranslation } from 'react-i18next';
// import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
// import { ToastContainer } from 'react-toastify';
// import './App.css';
// import AcquisitionChart from './components/AcquisitionChart';
// import Analytics from './components/Analytics';
// import EventDetails from './components/EventDetails';
// import EventShareRouter from './components/EventShare/EventShareRouter';
// import EventsList from './components/EventsList';
// import Login from './components/Login';
// import LoginPage from './components/LoginPage';
// import { MealTrainForm } from './components/MealTrainForm';
// import { WebSocketServer } from 'ws';

// import 'react-toastify/dist/ReactToastify.css';
// // 🧩 Context לשיתוף WebSocket

// import AppHome from './components/HomePage';
// import MenuDisplay from './components/MenuDisplay';
// import NavBar from './components/NavBar';
// import SignupForm from './components/Signup/SignupForm';

// // Context
// import { AuthProvider } from './context/AuthContext';
// import MonthlyActiveUsersByApp from './components/MonthlyActiveUsersByApp';
// import EventDistributionChart from './components/EventDistributionChart';
// import GeneralStatisticsCard from './components/GeneralStatistics';
// import EventStatisticsCard from './components/EventsStatistics';
// import ShabbatStatisticsCard from './components/ShabbatStatistics';
// import MealsStatisticsCard from './components/MealsStatistics';
// import ShabbatSyncAnalytics from './components/ShabbatSyncAnalytics';
// // i18n Configuration


// // import Navbar from './components/Navbar';

// // :jigsaw: Context לשיתוף WebSocket
// export const SocketContext = createContext<WebSocket | null>(null);
// function App() {
//   const { t }: { t: (key: string) => string } = useTranslation();
//   const socketRef = useRef<WebSocket | null>(null);
//   const [isSocketConnected, setIsSocketConnected] = useState(false);
//   // שינוי כיוון טקסט לפי שפה
//   const { i18n } = useTranslation();
//   // יוצרים את ה-theme דינמית לפי השפה הנוכחית
//   const theme = useMemo(() => {
//     const direction = i18n.language === 'he' ? 'rtl' : 'ltr';
//     const locale = i18n.language === 'he' ? heIL : enUS;
//     return createTheme(
//       {
//         direction,
//         // typography: {
//         //   // אפשר לשים פה הגדרות גופן לפי שפה אם רוצים
//         // },
//       },
//       locale
//     );
//   }, [i18n.language]);
//   useEffect(() => {
//     const dir = i18n.language === 'he' ? 'rtl' : 'ltr';
//     document.documentElement.dir = dir;
//     document.documentElement.lang = i18n.language;
//   }, [i18n.language]);
//   // יצירת חיבור ל־WebSocket
//   useEffect(() => {
//     socketRef.current = new WebSocket('ws://localhost:8080');
//     socketRef.current.onopen = () => {
//       console.log(':white_check_mark: התחברנו ל־WebSocket');
//       setIsSocketConnected(true);
//       socketRef.current?.send('שלום מהקליינט :tada:');
//     };
//     socketRef.current.onmessage = (event) => {
//       console.log(':incoming_envelope: הודעה מהשרת:', event.data);
//     };
//     socketRef.current.onclose = () => {
//       console.log(':lock: נותק מהשרת');
//       setIsSocketConnected(false);
//     };
//     socketRef.current.onerror = (error) => {
//       console.error(':exclamation: שגיאת WebSocket:', error);
//       setIsSocketConnected(false);
//     };
//     return () => {
//       socketRef.current?.close();
//       setIsSocketConnected(false);
//     };
//   }, []);
//   return (
//     <SocketContext.Provider value={socketRef.current}>
//       <div className="App" dir={i18n.language === 'he' ? 'rtl' : 'ltr'}>
//         <ThemeProvider theme={theme}>
//           <CssBaseline />
//           <Router>
//             <NavBar />
//             <Routes>
//               <Route path="/" element={<Login />} />
//               <Route path="/login" element={<Login />} />
//               <Route path="/login_page" element={<LoginPage />} />
//               <Route path="/register" element={<SignupForm />} />
//               <Route path="/AppHome" element={<AppHome />} />
//               <Route path="/share/:token" element={<EventShareRouter />} />
//               <Route path="/event/:id" element={<EventDetails />} />
//               <Route path="/event/:eventId/menu" element={<MenuDisplay />} />
//               <Route path="/menu/:eventId" element={<MenuDisplay />} />
//               <Route path="/graph" element={<AcquisitionChart />} />
//               <Route path="/events" element={<EventsList />} />
//               <Route path="*" element={<div>404 Not Found</div>} />
//               <Route path="/Analytics" element={<Analytics />} />
//               <Route path="/general-statistics" element={<GeneralStatisticsCard />} />
//               <Route path="/events-statistics" element={<EventStatisticsCard />} />
//               <Route path="/shabbat-statistics" element={<ShabbatSyncAnalytics />} />
//               <Route path="/meals-statistics" element={<MealsStatisticsCard />} />
//             </Routes>
//           </Router>
//           <ToastContainer aria-label="Toast notifications container" />
//         </ThemeProvider>
//       </div>
//     </SocketContext.Provider>
//   );
//   // return (
//   //   <SocketContext.Provider value={socketRef.current}>
//   //     <AuthProvider>
//   //       <Router>
//   //         <div className="App" dir={i18n.language === 'he' ? 'rtl' : 'ltr'}>
//   //           <NavBar></NavBar>
//   //           <Routes>
//   //             <Route path="/" element={<Login />} />
//   //             <Route path="/Analytics" element={<Analytics />} />
//   //             <Route path="/login_page" element={<LoginPage />} />
//   //             <Route path="/events" element={<EventsList />} />
//   //             <Route path="/share/:token" element={<EventShareRouter />} />
//   //             <Route path="/event/:id" element={<EventDetails />} />
//   //             <Route path="/menu/:eventId" element={<MenuDisplay />} />
//   //             <Route path="/register" element={<SignupForm />} />
//   //             <Route path='/graph' element={<AcquisitionChart />} />
//   //             <Route path="/AppHome" element={<AppHome />} />
//   //             <Route path="/login" element={<Login />} />
//   //             <Route path="/event/:eventId/menu" element={<MenuDisplay />} />
//   //             <Route path="/menu/:eventId/" element={<MenuDisplay />} />
//   //             <Route path="/general-statistics" element={<GeneralStatisticsCard />} />
//   //             <Route path="/events-statistics" element={<EventStatisticsCard />} />
//   //             <Route path="/shabbat-statistics" element={<ShabbatStatisticsCard />} />
//   //             <Route path="/meals-statistics" element={<MealsStatisticsCard />} />
//   //             <Route path="*" element={<div>404 Not Found</div>} />
//   //             <Route path="/events" element={
//   //               <ThemeProvider theme={theme}>
//   //                 <CssBaseline />
//   //                 <EventsList />
//   //               </ThemeProvider>
//   //             } />
//   //           </Routes>
//   //         </div>
//   //       </Router>
//   //     </AuthProvider >
//   //     <ToastContainer />
//   //   </SocketContext.Provider>
//   // );
// }
// export default App;







import { CssBaseline } from '@mui/material';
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
import ProfileSettings from './components/Shabatix/ProfileSetting';
// 🧩 Context לשיתוף WebSocket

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
              <Route path="/shareLocation" element={<ShareLocationFirst />} />
              <Route path="/shabbat" element={<ShabbatMainScreen />} />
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
export default App;