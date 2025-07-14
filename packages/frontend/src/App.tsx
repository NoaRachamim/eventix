import React, { useEffect, useRef, useState, useMemo, createContext } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';
import { enUS, heIL } from '@mui/material/locale';
import './App.css';

import EventsList from './components/EventsList';
import EventDetails from './components/EventDetails';
import EventShareRouter from './components/EventShare/EventShareRouter';
import MenuDisplay from './components/MenuDisplay';
import LanguageSwitcher from './components/LanguageSwitcher';
import Login from './components/Login';
import LoginPage from './components/LoginPage';
import SignupForm from './components/Signup/SignupForm';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// 🧩 יצירת Context ל־WebSocket
export const SocketContext = createContext<WebSocket | null>(null);

function App() {
  const { t, i18n } = useTranslation();
  const socketRef = useRef<WebSocket | null>(null);
  const [isSocketConnected, setIsSocketConnected] = useState(false);

  // יצירת Theme דינמי לפי שפה
  const theme = useMemo(() => {
    const direction = i18n.language === 'he' ? 'rtl' : 'ltr';
    const locale = i18n.language === 'he' ? heIL : enUS;
    return createTheme({ direction }, locale);
  }, [i18n.language]);

  // שינוי כיוון דף לפי שפה
  useEffect(() => {
    document.documentElement.dir = i18n.language === 'he' ? 'rtl' : 'ltr';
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
      console.log('📩 הודעה מהשרת:', event.data);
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
          <header className="App-header">
            <h1 style={{ fontSize: '48px', margin: 0 }}>Eventix</h1>
            <h1>{t('title')}</h1>
            <LanguageSwitcher />
            {/* ✅ ניתן להחזיר סטטוס WebSocket אם תרצה */}
          </header>

          <Routes>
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
          </Routes>
        </Router>
        <ToastContainer />
      </div>
    </SocketContext.Provider>
  );
}

export default App;
