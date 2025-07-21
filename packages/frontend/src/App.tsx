import { CssBaseline } from '@mui/material';
import { enUS, heIL } from '@mui/material/locale';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { createContext, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import './App.css';
import AcquisitionChart from './components/AcquisitionChart';
import EventDetails from './components/EventDetails';
import EventShareRouter from './components/EventShare/EventShareRouter';
import EventsList from './components/EventsList';
import Login from './components/Login';
import LoginPage from './components/LoginPage';
import { MealTrainForm } from './components/MealTrainForm';
// :jigsaw: Context לשיתוף WebSocket
import i18n from './i18n/i18n';
// :jigsaw: Context לשיתוף WebSocket
import { ToastContainer } from 'react-toastify';
import AppHome from './components/HomePage';
import MenuDisplay from './components/MenuDisplay';
import Navbar from './components/Navbar';
import ShabbatMainScreen from './components/Shabatix/ShabbatMainScreen';
import SignupForm from './components/Signup/SignupForm';
import MonthlyActiveUsersByApp from './components/MonthlyActiveUsersByApp';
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
          {/* <header  className="App-header">
          <h1 style={{ fontSize: '48px', margin: 0 }}>Eventix</h1>
          <div style={{ fontSize: '14px', opacity: 0.8 }}>
            סטטוס בריאות יועבר מהקומפוננטה הפנימית
          </div>
          <h1>{t('title')}</h1>
              <LanguageSwitcher />
        </header> */}
          {/* <MonthlyActiveUsersByApp></MonthlyActiveUsersByApp>
          <AcquisitionChart></AcquisitionChart> */}
          <Navbar></Navbar>
          <Routes>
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
            <Route path='/graph' element={<AcquisitionChart />} />
            <Route path='/bar' element={<MonthlyActiveUsersByApp />}/>
            <Route path="*" element={<div>404 Not Found</div>} />
          </Routes>
        </Router>
            <ToastContainer position="top-center" autoClose={3000} />
      </div>
    </SocketContext.Provider>
  );
}
export default App;