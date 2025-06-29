import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import EventsList from './components/EventsList';
import EventDetails from './components/EventDetails';
import LanguageSwitcher from './components/LanguageSwitcher';
import { useTranslation  } from 'react-i18next';
import './App.css';
import i18n from './i18n/i18n';
import EventSharedView from './components/EventSharedView'
import './App.css';
import { EventDetailsView } from '@eventix/shared';



//====================
const mockEvent :EventDetailsView = {
  title: "ארוחת שישי משפחתית",
  datetime: new Date("2025-07-12T18:30:00"),
  location: "תל אביב, רח' השלום 10",
  description: "מצפים לראות אתכם לארוחה כיפית עם אוכל טעים ואווירה נעימה",
  DietaryRestriction:["ללא גלוטן","חלבי"],
  joinedCount: 12,
  shareUrl: "https://translate.google.com/?sl=en&tl=iw&text=expiration&op=translate"
};
//===========================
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
          {/* <Route path="/" element={<EventsList />} /> */}
          <Route path="/" element={<EventSharedView myDetailsView={mockEvent} />} />
          <Route path="/event/:id" element={<EventDetails />} />
          <Route path="*" element={<div>404 Not Found</div>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;