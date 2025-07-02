import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import EventsList from './components/EventsList';
import EventDetails from './components/EventDetails';
import LanguageSwitcher from './components/LanguageSwitcher';
import { useTranslation  } from 'react-i18next';
import './App.css';
import i18n from './i18n/i18n';
import MealInvitation from './components/EventFullView';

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
          {/* <EventPreview></EventPreview> */}
        </header>
        <Routes>
          {/* <Route path="/" element={<EventPreview/>} /> */}
          <Route path="/" element={<EventsList />} />
          <Route path="/event/:id" element={<EventDetails />} />
          <Route path="*" element={<div>404 Not Found</div>} />
          <Route path="/my" element={<MealInvitation />} />

        </Routes>
      </div>
    </Router>
  );
}
export default App;