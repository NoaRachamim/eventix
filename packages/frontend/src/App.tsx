import { GoogleOAuthProvider } from '@react-oauth/google';
// import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
// import './App.css';
// import EventDetails from './components/EventDetails';
// import EventsList from './components/EventsList';
import LinkGoogleAccount from './components/LinkGoogleAccount';

const CLIENT = 'http://480612303107-8hktn2197hvsaabtmvo9qqtulr0dv78c.apps.googleusercontent.com/'
import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import EventsList from './components/EventsList';
import EventDetails from './components/EventDetails';
import LanguageSwitcher from './components/LanguageSwitcher';
import { useTranslation } from 'react-i18next';
import './App.css';
import i18n from './i18n/i18n';
import Login from './components/Login';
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
          <Route path="/" element={<Login />} />
          <Route path="/events" element={<EventsList />} />
          <Route path="/event/:id" element={<EventDetails />} />
          <Route path="/register" element={<SignupForm />} />
          <Route path="/login_page" element={<LoginPage />} />
          <Route path="*" element={<div>404 Not Found</div>} />
        </Routes>
        <GoogleOAuthProvider clientId={process.env.REACT_APP_GOOGLE_CLIENT_ID!}>
          <div className="App">
            <LinkGoogleAccount />
          </div>
        </GoogleOAuthProvider>
      </Router>

      

   

          

      </div>
    


  );
};

export default App;