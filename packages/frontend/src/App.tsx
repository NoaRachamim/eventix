import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useEffect, useRef, useState, createContext } from 'react';
import './App.css';
import React, {  useMemo } from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { enUS, heIL } from '@mui/material/locale';
import './App.css';
import EventDetails from './components/EventDetails';
import EventShareRouter from './components/EventShare/EventShareRouter';
import EventsList from './components/EventsList';
//import LanguageSwitcher from './components/LanguageSwitcher';
import Login from './components/Login';
import LoginPage from './components/LoginPage';
//import AnalyticsCards from './components/AnalyticsCards'
import EventDistributionChart from './components/EventDistributionChart'
 import MonthlyActiveUsersByApp from './components/MonthlyActiveUsersByApp';
// 🧩 Context לשיתוף WebSocket
import MenuDisplay from './components/MenuDisplay';
//import i18n from './i18n/i18n';
import AcquisitionChart from './components/AcquisitionChart';
import { ToastContainer } from 'react-toastify';
import SignupForm from './components/Signup/SignupForm';
import { CssBaseline } from '@mui/material';




// :jigsaw: Context לשיתוף WebSocket
export const SocketContext = createContext<WebSocket | null>(null);
function App() {
 // const { t }: { t: (key: string) => string } = useTranslation();
  const socketRef = useRef<WebSocket | null>(null);
  const [isSocketConnected, setIsSocketConnected] = useState(false);
  // שינוי כיוון טקסט לפי שפה
    const { i18n } = useTranslation();
  // יוצרים את ה-theme דינמית לפי השפה הנוכחית
  const theme = useMemo(() => {
    const direction = i18n.language === 'he' ? 'rtl' : 'ltr';
    const locale = i18n.language === 'he' ? heIL : enUS;
    return createTheme(
      {
        direction,
        // typography: {
        //   // אפשר לשים פה הגדרות גופן לפי שפה אם רוצים
        // },
      },
      locale
    );
  }, [i18n.language]);
  useEffect(() => {
    const dir = i18n.language === 'he' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
        document.documentElement.lang = i18n.language;
  }, [i18n.language]);
  // יצירת חיבור ל־WebSocket
  useEffect(() => {
    socketRef.current = new WebSocket('ws://localhost:8080');
    socketRef.current.onopen = () => {
      console.log('✅ התחברנו ל־WebSocket');
      setIsSocketConnected(true);
      socketRef.current?.send('שלום מהקליינט 🎉');
    };
    socketRef.current.onmessage = (event) => {
      console.log(':incoming_envelope: הודעה מהשרת:', event.data);
    };
    socketRef.current.onclose = () => {
      console.log('🔒 נותק מהשרת');
      setIsSocketConnected(false);
    };
    socketRef.current.onerror = (error) => {
      console.error('❗ שגיאת WebSocket:', error);
      setIsSocketConnected(false);
    };
    return () => {
      socketRef.current?.close();
      setIsSocketConnected(false);
    };
  }, []);
  return (
    <SocketContext.Provider value={socketRef.current}>
    <div className="App" dir={i18n.language === 'he' ? 'rtl' : 'ltr'}>
      <Router>
        {/* <Navbar></Navbar> */}

        <Routes>
          {/* // <Route path="/events" element={<EventsList />} />
          // <Route path="/event/:id" element={<EventDetails />} />
          // <Route path="/ChangePassword" element={<ChangePassword />} />
          // <Route path="/" element={<Login />} />
          // <Route path="/" element={<LoginPage />} /> */}

          <Route path="/" element={<MonthlyActiveUsersByApp />} />
          <Route path="/events" element={<EventsList />} />
          <Route path="/share/:token" element={<EventShareRouter />} />
          <Route path="/event/:id" element={<EventDetails />} />
          <Route path="/menu/:eventId" element={<MenuDisplay />} />
          <Route path="/register" element={<SignupForm />} />
          <Route path="/login_page" element={<LoginPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/menu/:eventId/" element={<MenuDisplay />} />
          <Route path='/graph' element={<AcquisitionChart />} />
          <Route path="*" element={<div>404 Not Found</div>} />
          <Route path="/events" element={
            <ThemeProvider theme={theme}>
               <CssBaseline />
                <EventsList />
            </ThemeProvider>
          } />
            <Route path="/share/:token" element={<EventShareRouter />} />
            <Route path="/event/:id" element={<EventDetails />} />
            <Route path="/register" element={<SignupForm />} />
            <Route path="/login_page" element={<LoginPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/event/:eventId/menu" element={<MenuDisplay />} />
            <Route path="/menu/:eventId/" element={<MenuDisplay />} />
            <Route path="*" element={<div>404 Not Found</div>} />
          </Routes>
        
      </Router>
    
 
       
        <ToastContainer />
      </div>
        </SocketContext.Provider>
  );
}
export default App;






// import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
// import { useTranslation } from 'react-i18next';
// import { useEffect, useRef, useState, createContext } from 'react';
// import './App.css';
// import React, {  useMemo } from 'react';
// import { createTheme, ThemeProvider } from '@mui/material/styles';
// import { enUS, heIL } from '@mui/material/locale';
// import './App.css';
// import EventDetails from './components/EventDetails';
// import EventShareRouter from './components/EventShare/EventShareRouter';
// import EventsList from './components/EventsList';
// import LanguageSwitcher from './components/LanguageSwitcher';
// import Login from './components/Login';
// import LoginPage from './components/LoginPage';
// // import { MealTrainForm } from './components/MealTrainForm';

// // 🧩 Context לשיתוף WebSocket
// import MenuDisplay from './components/MenuDisplay';
// import i18n from './i18n/i18n';
// import AcquisitionChart from './components/AcquisitionChart';
// import { ToastContainer } from 'react-toastify';
// import SignupForm from './components/Signup/SignupForm';
// import { CssBaseline } from '@mui/material';
// import EventDistributionChart from './components/EventDistributionChart';
// // import AppHome from './components/HomePage';
// // import Navbar from './components/Navbar';



// // :jigsaw: Context לשיתוף WebSocket
// export const SocketContext = createContext<WebSocket | null>(null);
// function App() {
//   const { t }: { t: (key: string) => string } = useTranslation();
//   const socketRef = useRef<WebSocket | null>(null);
//   const [isSocketConnected, setIsSocketConnected] = useState(false);
//   // שינוי כיוון טקסט לפי שפה
//     const { i18n } = useTranslation();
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
//         document.documentElement.lang = i18n.language;
//   }, [i18n.language]);
//   // יצירת חיבור ל־WebSocket
//   useEffect(() => {
//     socketRef.current = new WebSocket('ws://localhost:8080');
//     socketRef.current.onopen = () => {
//       console.log('✅ התחברנו ל־WebSocket');
//       setIsSocketConnected(true);
//       socketRef.current?.send('שלום מהקליינט 🎉');
//     };
//     socketRef.current.onmessage = (event) => {
//       console.log(':incoming_envelope: הודעה מהשרת:', event.data);
//     };
//     socketRef.current.onclose = () => {
//       console.log('🔒 נותק מהשרת');
//       setIsSocketConnected(false);
//     };
//     socketRef.current.onerror = (error) => {
//       console.error('❗ שגיאת WebSocket:', error);
//       setIsSocketConnected(false);
//     };
//     return () => {
//       socketRef.current?.close();
//       setIsSocketConnected(false);
//     };
//   }, []);
//   return (
//     <SocketContext.Provider value={socketRef.current}>
//     <div className="App" dir={i18n.language === 'he' ? 'rtl' : 'ltr'}>
//       <Router>
//         {/* <Navbar></Navbar> */}

//         <Routes>
//           {/* // <Route path="/events" element={<EventsList />} />
//           // <Route path="/event/:id" element={<EventDetails />} />
//           // <Route path="/ChangePassword" element={<ChangePassword />} />
//           // <Route path="/" element={<Login />} />
//           // <Route path="/" element={<LoginPage />} /> */}

//           {/* <Route path="/" element={<Login />} /> */}
//           <Route path="/events" element={<EventsList />} />
//           <Route path="/share/:token" element={<EventShareRouter />} />
//           <Route path="/event/:id" element={<EventDetails />} />
//           <Route path="/menu/:eventId" element={<MenuDisplay />} />
//           <Route path="/register" element={<SignupForm />} />
//           <Route path="/login_page" element={<LoginPage />} />
//           <Route path="/login" element={<Login />} />
//           <Route path="/menu/:eventId/" element={<MenuDisplay />} />
//           <Route path='/graph' element={<AcquisitionChart />} />
//           <Route path="*" element={<div>404 Not Found</div>} />
//                    {/* <Route path="/AppHome" element={<AppHome/> }/> */}
//           <Route path="/" element={<EventDistributionChart/>} />
//           <Route path="/events" element={
//             <ThemeProvider theme={theme}>
//                <CssBaseline />
//                 <EventsList />
//             </ThemeProvider>
//           } />
//             <Route path="/share/:token" element={<EventShareRouter />} />
//             <Route path="/event/:id" element={<EventDetails />} />
//             <Route path="/register" element={<SignupForm />} />
//             <Route path="/login_page" element={<LoginPage />} />
//             <Route path="/login" element={<Login />} />
//             <Route path="/event/:eventId/menu" element={<MenuDisplay />} />
//             <Route path="/menu/:eventId/" element={<MenuDisplay />} />
//             <Route path="*" element={<div>404 Not Found</div>} />
//           </Routes>
        
//       </Router>
    
 
       
//         <ToastContainer />
//       </div>
//         </SocketContext.Provider>
//   );
// }
// export default App;