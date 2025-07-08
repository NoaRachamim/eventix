// App.tsx
import { useEffect, useRef, createContext } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import EventDetails from './components/EventDetails';
import EventsList from './components/EventsList';
import LanguageSwitcher from './components/LanguageSwitcher';
import MenuDisplay from './components/MenuDisplay';
import './App.css';


import './App.css';
import Login from './components/Login';
import LoginPage from './components/LoginPage';
import i18n from './i18n/i18n';
import { ToastContainer } from 'react-toastify';
import SignupForm from './components/Signup/SignupForm';
import EventShareRouter from './components/EventShare/EventShareRouter';


// 🧩 יצירת Context כדי לשתף את ה־socket לכל הקומפוננטות
export const SocketContext = createContext<WebSocket | null>(null);

function App() {
  const { t } = useTranslation();
  const socketRef = useRef<WebSocket | null>(null);

  // 🎯 עדכון כיוון כתיבה לפי שפה
  useEffect(() => {
    const dir = i18n.language === 'he' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
  }, [i18n.language]);

  // 📡 יצירת חיבור ל־WebSocket
  useEffect(() => {
    socketRef.current = new WebSocket('ws://localhost:8080');

    socketRef.current.onopen = () => {
      console.log('✅ התחברנו לשרת WebSocket');
      socketRef.current?.send('שלום מהקליינט 🎉');
    };

    socketRef.current.onmessage = (event) => {
      console.log('📨 הודעה מהשרת:', event.data);
    };

    socketRef.current.onclose = () => {
      console.log('🔒 נותק מהשרת');
    };

    socketRef.current.onerror = (error) => {
      console.error('❗ שגיאת WebSocket:', error);
    };

    return () => {
      socketRef.current?.close();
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
          </header>

          <Routes>
            <Route path="/" element={<Login />} />
            <Route path="/events" element={<EventsList />} />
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
    <div className="App" dir={i18n.language === 'he' ? 'rtl' : 'ltr'}>
      <Router>
        <header className="App-header">
          <h1 style={{ fontSize: '48px', margin: 0 }}>Eventix</h1>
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
      </div>
    </SocketContext.Provider>
  );
}

export default App;
