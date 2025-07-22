import React, { useEffect, useMemo, useRef, useState, createContext } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import EventsList from './components/EventsList';
import MenuDisplay from './components/MenuDisplay';
import { useTranslation } from 'react-i18next';
import './App.css';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { enUS, heIL } from '@mui/material/locale';
import './App.css';
import UserEventsList from './components/EventUserList';
import Login from './components/Login';
import LoginPage from './components/LoginPage';
import { ToastContainer } from 'react-toastify';
import SignupForm from './components/Signup/SignupForm';
import Manage from './components/MealTrain/Manage';
import { MealTrainForm } from './components/MealTrainForm';
// :jigsaw: Context לשיתוף WebSocket
import i18n from './i18n/i18n';
import AcquisitionChart from './components/AcquisitionChart';
import { CssBaseline } from '@mui/material';
import LanguageSwitcher from './components/LanguageSwitcher';
import EventShareRouter from './components/EventShare/EventShareRouter';
import EventDetails from './components/EventDetails';
import AppHome from './components/HomePage';
import Navbar from './components/NavBar';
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
  }, [i18n.language]);
  // יצירת חיבור ל־WebSocket
  useEffect(() => {
    socketRef.current = new WebSocket('ws://localhost:8080');
    socketRef.current.onopen = () => {
      console.log(':white_check_mark: התחברנו ל־WebSocket');
      setIsSocketConnected(true);
      socketRef.current?.send('שלום מהקליינט :tada:');
    };
    socketRef.current.onmessage = (event) => {
      console.log(':incoming_envelope: הודעה מהשרת:', event.data);
    };
    socketRef.current.onclose = () => {
      console.log(':lock: נותק מהשרת');
      setIsSocketConnected(false);
    };
    socketRef.current.onerror = (error) => {
      console.error(':exclamation: שגיאת WebSocket:', error);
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
          <Navbar></Navbar>
          <Routes>
            {/* // <Route path="/events" element={<EventsList />} />
          // <Route path="/event/:id" element={<EventDetails />} />
          // <Route path="/ChangePassword" element={<ChangePassword />} />
          // <Route path="/" element={<Login />} />
          // <Route path="/" element={<LoginPage />} /> */}
            <Route path="/" element={<Login />} />
            <Route path="/events" element={<EventsList />} />
            <Route path="/share/:token" element={<EventShareRouter />} />
            <Route path="/event/:id" element={<EventDetails />} />
            <Route path="/menu/:eventId" element={<MenuDisplay />} />
            <Route path="/register" element={<SignupForm />} />
            <Route path="/login_page" element={<LoginPage />} />
            <Route path="/login" element={<Login />} />
            {/* <Route path="/event/:id/menu" element={<div>Menu Display Component</div>} /> */}
            <Route path="/menu/:eventId/" element={<MenuDisplay />} />
            <Route path='/graph' element={<AcquisitionChart />} />
            <Route path="*" element={<div>404 Not Found</div>} />
            <Route path="/AppHome" element={<AppHome />} />
            <Route path="/" element={<Login />} />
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
            <Route path="/manage" element={<Manage />} />
            <Route path="/my-events" element={<UserEventsList />} />
            <Route path="/share/:token" element={<EventShareRouter />} />
            <Route path="/manage" element={<Manage />} />
          </Routes>
        </Router>
        <ToastContainer />
      </div>
    </SocketContext.Provider>
  );
}
export default App;