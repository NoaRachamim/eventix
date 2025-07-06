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

import { ok } from 'assert';
import SignupForm from './components/Signup/SignupForm';


function App() {
  const { t }: { t: (key: string) => string } = useTranslation();

  useEffect(() => {
    const dir = i18n.language === 'he' ? 'rtl' : 'ltr';
    document.documentElement.dir = dir;
  }, [i18n.language]);

  return (


    <div className="App" dir={i18n.language === 'he' ? 'rtl' : 'ltr'}>
      <Router>
        <header className="App-header">
          <h1>{t('title')}</h1>
          <LanguageSwitcher />
        </header>

        {/* להעביר לטופס הרשמה או התחברות של אביטל */}
        {/* הוספתי כפתור להרשמה דרך גוגל */}
        <LoginPage />

        <Routes>
          {/* // <Route path="/events" element={<EventsList />} />
          // <Route path="/event/:id" element={<EventDetails />} />
          // <Route path="/ChangePassword" element={<ChangePassword />} />
          // <Route path="/" element={<Login />} />
          // <Route path="/" element={<LoginPage />} /> */}

          <Route path="/" element={<Login />} />
          <Route path="/events" element={<EventsList />} />
          <Route path="/event/:id" element={<EventDetails />} />
          <Route path="/register" element={<SignupForm />} />
          <Route path="/login_page" element={<LoginPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<SignupForm />} />
          {/* Add more routes as needed */}
          <Route path="*" element={<div>404 Not Found</div>} />
        </Routes>
      </Router>

      

   

          

      </div>
    


  );
};

export default App;