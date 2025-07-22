import { CssBaseline } from '@mui/material';
import { enUS, heIL } from '@mui/material/locale';
import { createTheme, ThemeProvider } from '@mui/material/styles';
import { createContext, useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';

import './App.css';
import 'react-toastify/dist/ReactToastify.css';

// Components
import AcquisitionChart from './components/AcquisitionChart';
import Analytics from './components/Analytics';
import EventDetails from './components/EventDetails';
import EventShareRouter from './components/EventShare/EventShareRouter';
import EventsList from './components/EventsList';
import Login from './components/Login';
import LoginPage from './components/LoginPage';
import { MealTrainForm } from './components/MealTrainForm';
import MenuDisplay from './components/MenuDisplay';
import SignupForm from './components/Signup/SignupForm';
import AppHome from './components/HomePage';
import Navbar from './components/NavBar';
import MonthlyActiveUsersByApp from './components/MonthlyActiveUsersByApp';
import GeneralStatisticsCard from './components/GeneralStatistics';
import EventStatisticsCard from './components/EventsStatistics';
import ShabbatStatisticsCard from './components/ShabbatStatistics';
import MealsStatisticsCard from './components/MealsStatistics';

// Context
import { AuthProvider } from './context/AuthContext';

// WebSocket Context
export const SocketContext = createContext<WebSocket | null>(null);

function App() {
  const { t }: { t: (key: string) => string } = useTranslation();
  const socketRef = useRef<WebSocket | null>(null);
  const [isSocketConnected, setIsSocketConnected] = useState(false);
  const { i18n } = useTranslation();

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
      <AuthProvider>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <div className="App" dir={i18n.language === 'he' ? 'rtl' : 'ltr'}>
            <Router>
              <Navbar />
              <Routes>
                <Route path="/" element={<Login />} />
                <Route path="/login" element={<Login />} />
                <Route path="/login_page" element={<LoginPage />} />
                <Route path="/register" element={<SignupForm />} />
                <Route path="/AppHome" element={<AppHome />} />
                <Route path="/events" element={<EventsList />} />
                <Route path="/event/:id" element={<EventDetails />} />
                <Route path="/menu/:eventId" element={<MenuDisplay />} />
                <Route path="/event/:eventId/menu" element={<MenuDisplay />} />
                <Route path="/share/:token" element={<EventShareRouter />} />
                <Route path="/graph" element={<AcquisitionChart />} />
                <Route path="/Analytics" element={<Analytics />} />
                <Route path="/general-statistics" element={<GeneralStatisticsCard />} />
                <Route path="/events-statistics" element={<EventStatisticsCard />} />
                <Route path="/shabbat-statistics" element={<ShabbatStatisticsCard />} />
                <Route path="/meals-statistics" element={<MealsStatisticsCard />} />
                <Route path="*" element={<div>404 Not Found</div>} />
              </Routes>
            </Router>
            <ToastContainer aria-label="Toast notifications container" />
          </div>
        </ThemeProvider>
      </AuthProvider>
    </SocketContext.Provider>
  );
}

export default App;
