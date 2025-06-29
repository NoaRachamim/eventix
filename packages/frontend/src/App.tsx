import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import EventsList from './components/EventsList';
import EventDetails from './components/EventDetails';
// import  EventCard  from './components/EventCard';
import Login from './components/Login';
import ChangePassword from './components/Password';
import LanguageSwitcher from './components/LanguageSwitcher';
import { useTranslation } from 'react-i18next';
import './App.css';
import i18n from './i18n/i18n';
import LoginPage from './components/LoginPage';

function App() {
  const { t }: { t: (key: string) => string } = useTranslation();

  useEffect(() => {
    const dir = i18n.language === 'he' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
  }, [i18n.language]);

  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <h1>{t('title')}</h1>

          <LanguageSwitcher />
        </header>

        {/* להעביר לטופס הרשמה או התחברות של אביטל */}
        {/* הוספתי כפתור להרשמה דרך גוגל */}
        <LoginPage />

        <Routes>
          <Route path="/events" element={<EventsList />} />
          <Route path="/event/:id" element={<EventDetails />} />
          <Route path="/ChangePassword" element={<ChangePassword />} />
          <Route path="/" element={<Login />} />
          <Route path="/" element={<LoginPage />} />
          <Route path="*" element={<div>404 Not Found</div>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;