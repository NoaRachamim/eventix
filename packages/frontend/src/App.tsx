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
import LanguageSwitcher from './components/LanguageSwitcher';
import Login from './components/Login';
import LoginPage from './components/LoginPage';
import { MealTrainForm } from './components/MealTrainForm';

// 🧩 Context לשיתוף WebSocket
import MenuDisplay from './components/MenuDisplay';
import i18n from './i18n/i18n';
import { ToastContainer } from 'react-toastify';
import SignupForm from './components/Signup/SignupForm';
import EventShareRouter from './components/EventShare/EventShareRouter';
// import ShabbatMainScreen from './components/Shabatix/ShabbatMainScreen';
import { CssBaseline } from '@mui/material';
import AppHome from './components/HomePage';
import Navbar from './components/Navbar';

// const sampleData = [
//   {
//     dateEnglish: 'October 7, 2025',
//     dateHebrew: 'י״ג תמוז',
//     parsha: 'שבת בלק',
//     locations: [
//       { name: 'Tel Aviv', subtitle: 'Home', type: 'home', people: 7, status: 'confirmed', myStatus: 'Going' },
//       { name: 'Parents', subtitle: 'Jerusalem', type: 'parents', people: 4 },
//       { name: 'In-Laws', subtitle: 'Netanya', type: 'inlaws', people: 2 },
//     ]
//   },
//   {
//     dateEnglish: 'October 14, 2025',
//     dateHebrew: 'כ׳ תמוז',
//     parsha: 'שבת פינחס',
//     locations: [
//       { name: 'Tel Aviv', subtitle: 'Home', type: 'home', people: 3, status: 'tentative', myStatus: 'Maybe' },
//       { name: 'Parents', subtitle: 'Jerusalem', type: 'parents', people: 5 },
//       { name: 'Sarah & Mike', subtitle: 'Ramat Gan', type: 'friends', people: 6 }
//     ]
//   }
// ];


// :jigsaw: Context לשיתוף WebSocket
export const SocketContext = createContext<WebSocket | null>(null);
function App() {
  const { t }: { t: (key: string) => string } = useTranslation();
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
<<<<<<< HEAD
        <header className="App-header">
          <div style={{ fontSize: '14px', opacity: 0.8 }}>
            {/* סטטוס בריאות יועבר מהקומפוננטה הפנימית */}
          </div>
          <h1>{t('title')}</h1>
          <LanguageSwitcher />
        </header>
        {/* להעביר לטופס הרשמה או התחברות של אביטל */}
        {/* הוספתי כפתור להרשמה דרך גוגל */}
        <Routes>
          <Route path="/" element={<Login />} />
          {/* <Route path="/" element={<ShabbatMainScreen data={sampleData} />} /> */}
          <Route path="/events" element={<EventsList />} />
          <Route path="/share/:token" element={<EventShareRouter />} />
          <Route path="/event/:id" element={<EventDetails />} />
          <Route path="/menu/:eventId" element={<MenuDisplay />} />
          <Route path="/register" element={<SignupForm />} />
          <Route path="/login_page" element={<LoginPage />} />
          <Route path="/login" element={<Login />} />
          {/* <Route path="/event/:id/menu" element={<div>Menu Display Component</div>} /> */}
          <Route path="/menu/:eventId/" element={<MenuDisplay />} />
          {/* Add more routes as needed */}
          <Route path="*" element={<div>404 Not Found</div>} />
        </Routes>
      </Router>
=======
        <Navbar></Navbar>

        <Routes>
          <Route path="/AppHome" element={<AppHome/> }/>
          <Route path="/" element={<Login/> }/>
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
>>>>>>> main
      </div>
        </SocketContext.Provider>
  );
}
export default App;
