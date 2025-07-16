import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import EventsList from './components/EventsList';
import EventDetails from './components/EventDetails';
import LanguageSwitcher from './components/LanguageSwitcher';
import { useTranslation } from 'react-i18next';
import MenuDisplay from './components/MenuDisplay';

import Decision from './components/Decision';

import './App.css';
import Login from './components/Login';
import LoginPage from './components/LoginPage';
import i18n from './i18n/i18n';
import { ToastContainer } from 'react-toastify';
import SignupForm from './components/Signup/SignupForm';
import EventShareRouter from './components/EventShare/EventShareRouter';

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
          <h1 style={{ fontSize: '48px', margin: 0 }}>Eventix</h1>
          <div style={{ fontSize: '14px', opacity: 0.8 }}>
            {/* סטטוס בריאות יועבר מהקומפוננטה הפנימית */}
          </div>
          <h1>{t('title')}</h1>
          <LanguageSwitcher />
        </header>
        <Routes>
          <Route path="/" element={<Login />} />

          <Route 
            path="/decision" 
            element={
              <Decision 
                shabbatName="Vayera"
                locations={[
                  {
                    id: 'loc1',
                    name: 'Tel Aviv',
                    count: 3,
                    priorityPeople: [
                      { name: 'Sarah', status: 'confirmed', starred: true },
                      { name: 'David', status: 'tentative' },
                    ],
                    others: [
                      { name: 'Leah', status: 'undecided' },
                      { name: 'Matan', status: 'not-here' },
                    ],
                  },
                  {
                    id: 'loc2',
                    name: 'Jerusalem',
                    count: 2,
                    priorityPeople: [
                      { name: 'Rachel', status: 'confirmed' },
                    ],
                    others: [
                      { name: 'Eli', status: 'tentative', starred: true },
                      { name: 'Noam', status: 'confirmed' },
                    ],
                  },
                ]}
              />
            } 
          />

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
      </Router>
    </div>
  );
};

export default App;
