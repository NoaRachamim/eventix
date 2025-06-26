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
    <div className="App">
      <Router>
        <header className="App-header">
<<<<<<< HEAD
          <h1 style={{ fontSize: '48px', margin: 0 }}>Eventix</h1>
          <div style={{ fontSize: '14px', opacity: 0.8 }}>
            {/* סטטוס בריאות יועבר מהקומפוננטה הפנימית */}
          </div>
=======
          <h1>{t('title')}</h1>

          <LanguageSwitcher />
>>>>>>> 89ff73e1358ce89bdbb9199855248aba8be40840
        </header>



        <main style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
          <Routes>
            <Route path="/" element={<EventsList />} />
            <Route path="/event/:id" element={<EventDetails />} />
            <Route path="*" element={<div>404 Not Found</div>} />
          </Routes>
        </main>
      </Router>
    </div>
  );
}

export default App;
