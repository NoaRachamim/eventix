import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import './App.css';
import EventDetails from './components/EventDetails';
import EventsList from './components/EventsList';
import LanguageSwitcher from './components/LanguageSwitcher';
import Login from './components/Login';
import LoginPage from './components/LoginPage';
import i18n from './i18n/i18n';
import MealInvitation from './components/EventFullView';
import { ToastContainer } from 'react-toastify';

import SignupForm from './components/Signup/SignupForm';


function App() {
  const { t }: { t: (key: string) => string } = useTranslation();

  useEffect(() => {
    const dir = i18n.language === 'he' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
  }, [i18n.language]);
  return (
    <Router>
      <h1>{t('title')}</h1>
      <div className="App" dir={i18n.language === 'he' ? 'rtl' : 'ltr'}>
        <header className="App-header">
          <h1 style={{ fontSize: '48px', margin: 0 }}>Eventix</h1>
          <div style={{ fontSize: '14px', opacity: 0.8 }}>
            {/* סטטוס בריאות יועבר מהקומפוננטה הפנימית */}
          </div>
          <h1>{t('title')}</h1>
          <LanguageSwitcher />
          {/* <EventPreview></EventPreview> */}
        </header>

        {/* להעביר לטופס הרשמה או התחברות של אביטל */}
        {/* הוספתי כפתור להרשמה דרך גוגל */}
        <Routes>
          {/* <Route path="/" element={<EventPreview/>} /> */}
          {/* <Route path="/" element={<EventsList />} /> */}
          <Route path="/" element={<Login />} />
          <Route path="/events" element={<EventsList />} />
          <Route path="/event/:id" element={<EventDetails />} />
          <Route path="/register" element={<SignupForm />} />
          <Route path="/login_page" element={<LoginPage />} />
          <Route path="/login" element={<Login />} />

          {/* Add more routes as needed */}
          <Route path="*" element={<div>404 Not Found</div>} />
          <Route path="/my" element={<MealInvitation />} />

        </Routes >
      </div >
    </Router>

  );

};

export default App;
