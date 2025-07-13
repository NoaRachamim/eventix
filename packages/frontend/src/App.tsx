import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import './App.css';
import EventDetails from './components/EventDetails';
import EventsList from './components/EventsList';
import LanguageSwitcher from './components/LanguageSwitcher';
import Login from './components/Login';
import LoginPage from './components/LoginPage';
import MenuDisplay from './components/MenuDisplay';
import i18n from './i18n/i18n';
import { ToastContainer } from 'react-toastify';
import SignupForm from './components/Signup/SignupForm';
import EventShareRouter from './components/EventShare/EventShareRouter';
// import ShabbatMainScreen from './components/Shabatix/ShabbatMainScreen';

// const sampleData = [
//   {
//     dateEnglish: 'October 7, 2025',
//     dateHebrew: 'י״ג תמוז',
//     parsha: 'שבת בלק',
//     locations: [
//       { name: 'Tel Aviv', subtitle: 'Home', type: 'home', people: 7, status: 'confirmed', myStatus: 'Going' },
//       { name: 'Parents', subtitle: 'Jerusalem', type: 'parents', people: 4 },
//       { name: 'In-Laws', subtitle: 'Netanya', type: 'inlaws', people: 2 },
//     ]
//   },
//   {
//     dateEnglish: 'October 14, 2025',
//     dateHebrew: 'כ׳ תמוז',
//     parsha: 'שבת פינחס',
//     locations: [
//       { name: 'Tel Aviv', subtitle: 'Home', type: 'home', people: 3, status: 'tentative', myStatus: 'Maybe' },
//       { name: 'Parents', subtitle: 'Jerusalem', type: 'parents', people: 5 },
//       { name: 'Sarah & Mike', subtitle: 'Ramat Gan', type: 'friends', people: 6 }
//     ]
//   }
// ];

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
        {/* להעביר לטופס הרשמה או התחברות של אביטל */}
        {/* הוספתי כפתור להרשמה דרך גוגל */}
        <Routes>
          <Route path="/" element={<Login />} />
          {/* <Route path="/" element={<ShabbatMainScreen data={sampleData} />} /> */}
          <Route path="/events" element={<EventsList />} />
          <Route path="/share/:token" element={<EventShareRouter />} />
          <Route path="/event/:id" element={<EventDetails />} />
          <Route path="/register" element={<SignupForm />} />
          <Route path="/login_page" element={<LoginPage />} />
          <Route path="/login" element={<Login />} />
          {/* <Route path="/event/:id/menu" element={<div>Menu Display Component</div>} /> */}
          <Route path="/menu/:eventId/" element={<MenuDisplay />} />
          {/* Add more routes as needed */}
          <Route path="*" element={<div>404 Not Found</div>} />
          <Route path="/menu/:eventId" element={<MenuDisplay />} />
        </Routes>
      </Router>
      </div>
  );
};
export default App;