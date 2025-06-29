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
import { useTranslation  } from 'react-i18next';
import './App.css';
import i18n from './i18n/i18n';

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
        <Routes>
          <Route path="/" element={<EventsList />} />
          <Route path="/event/:id" element={<EventDetails />} />
          <Route path="*" element={<div>404 Not Found</div>} />
        </Routes>
        <GoogleOAuthProvider clientId={process.env.REACT_APP_GOOGLE_CLIENT_ID!}>
          <div className="App">
            <LinkGoogleAccount />
          </div>
        </GoogleOAuthProvider>
      </div>
    </Router>
  );
}

export default App;