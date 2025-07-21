import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useEffect, useState, createContext } from 'react';
import './App.css';
import React, { useMemo } from 'react';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { enUS, heIL } from '@mui/material/locale';
import EventDetails from './components/EventDetails';
import EventShareRouter from './components/EventShare/EventShareRouter';
import EventsList from './components/EventsList';
import Login from './components/Login';
import LoginPage from './components/LoginPage';
import { MealTrainForm } from './components/MealTrainForm';
import MenuDisplay from './components/MenuDisplay';
import i18n from './i18n/i18n';
import AcquisitionChart from './components/AcquisitionChart';
import { ToastContainer } from 'react-toastify';
import SignupForm from './components/Signup/SignupForm';
import { CssBaseline } from '@mui/material';
import AppHome from './components/HomePage';
import Navbar from './components/Navbar';

export const SocketContext = createContext<WebSocket | null>(null);

function App() {
  const { t } = useTranslation();
  const { i18n } = useTranslation();
  const [socket, setSocket] = useState<WebSocket | null>(null);

  // יצירת theme לפי שפה
  const theme = useMemo(() => {
    const direction = i18n.language === 'he' ? 'rtl' : 'ltr';
    const locale = i18n.language === 'he' ? heIL : enUS;
    return createTheme({ direction }, locale);
  }, [i18n.language]);

  useEffect(() => {
    const dir = i18n.language === 'he' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);

  // יצירת WebSocket וחיבור
  useEffect(() => {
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
        <Router>
          <Navbar />
          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/events" element={<EventsList />} />
            <Route path="/share/:token" element={<EventShareRouter />} />
            <Route path="/event/:id" element={<EventDetails />} />
            <Route path="/menu/:eventId" element={<MenuDisplay />} />
            <Route path="/register" element={<SignupForm />} />
            <Route path="/login_page" element={<LoginPage />} />
            <Route path="/graph" element={<AcquisitionChart />} />
            <Route path="/AppHome" element={<AppHome />} />
            <Route path="*" element={<div>404 Not Found</div>} />
          </Routes>
        </Router>
        <ToastContainer />
      </div>
    </SocketContext.Provider>
  );
}

export default App;
