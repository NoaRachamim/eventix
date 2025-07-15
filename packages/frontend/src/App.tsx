import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import './App.css';
import EventDetails from './components/EventDetails';
import EventShareRouter from './components/EventShare/EventShareRouter';
import EventsList from './components/EventsList';
import LanguageSwitcher from './components/LanguageSwitcher';
import Login from './components/Login';
import LoginPage from './components/LoginPage';
import MenuDisplay from './components/MenuDisplay';
import SignupForm from './components/Signup/SignupForm';
import i18n from './i18n/i18n';
import Home from './components/Home';
import NavBar from './components/NavBar';
import Analytics from './components/Analytics';
import { AuthProvider, useAuth } from './context/AuthContext';

function App() {
  const { t }: { t: (key: string) => string } = useTranslation();

  useEffect(() => {
    const dir = i18n.language === 'he' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
  }, [i18n.language]);

  return (
    <AuthProvider>
      <Router>
        <div className="App" dir={i18n.language === 'he' ? 'rtl' : 'ltr'}>
          <header className="App-header">
            <h1 style={{ fontSize: '48px', margin: 0 }}>Eventix</h1>
            <div style={{ fontSize: '14px', opacity: 0.8 }}>
              {/* סטטוס בריאות יועבר מהקומפוננטה הפנימית */}
            </div>
            {/* <h1>{t('title')}</h1> */}
            <LanguageSwitcher />
          </header>
          <NavBar></NavBar>
          <Routes>
            <Route path="/" element={<Login />} />
            {/* <Route path="/nav_bar" element={<NavBar />} /> */}
            <Route path="/home" element={<Home />} />
            <Route path="/Analytics" element={<Analytics />} />
            <Route path="/events" element={<EventsList />} />
            <Route path="/share/:token" element={<EventShareRouter />} />
            <Route path="/event/:id" element={<EventDetails />} />
            <Route path="/menu/:eventId" element={<MenuDisplay />} />
            <Route path="/register" element={<SignupForm />} />
            <Route path="/login_page" element={<LoginPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/menu/:eventId/" element={<MenuDisplay />} />
            <Route path="*" element={<div>404 Not Found</div>} />
          </Routes>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
